-- ============================================================================
-- FotografAyiti — corrections de sécurité Supabase
--
-- À exécuter dans Supabase > SQL Editor, UN BLOC À LA FOIS (copiez un bloc,
-- cliquez sur Run, vérifiez qu'il n'y a pas d'erreur, puis passez au suivant).
-- Chaque bloc est dans une transaction : en cas d'erreur, rien n'est modifié.
-- Après chaque bloc, ouvrez le site et vérifiez que tout marche comme avant.
--
-- Si un problème apparaît après le BLOC 1, vous pouvez désactiver la protection
-- le temps de me le dire :
--   alter table public.photographers disable trigger photographers_protect_flags;
-- ============================================================================


-- ============================================================================
-- AVANT LE BLOC 1 : lancez cette requête seule pour voir qui est quoi
-- ============================================================================
-- select id, full_name, is_verified, can_moderate_posts, has_blue_badge
-- from public.photographers
-- order by created_at;
--
-- Repérez VOTRE compte (Authentication > Users > colonne UID) : c'est
-- l'identifiant à mettre à la place de REMPLACEZ-PAR-VOTRE-UID dans le BLOC 1.


-- ============================================================================
-- BLOC 1 — Profils : plus personne ne peut s'attribuer le Badge Bleu, le statut
-- « vérifié » ou le rôle de modérateur. Seuls les modérateurs peuvent le faire.
-- ============================================================================
begin;

-- Un modérateur = un profil avec can_moderate_posts = true
create or replace function public.is_moderator()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (select p.can_moderate_posts
       from public.photographers p
      where p.id = auth.uid()),
    false
  );
$$;

-- Vous devenez modérateur (à adapter : votre identifiant UID)
update public.photographers
   set can_moderate_posts = true
 where id = 'REMPLACEZ-PAR-VOTRE-UID';

-- Verrou sur les colonnes sensibles
create or replace function public.protect_photographer_flags()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  jwt_role text := coalesce(
    nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'role',
    ''
  );
begin
  -- Éditeur SQL / service_role : aucune restriction
  if jwt_role not in ('anon', 'authenticated') then
    return new;
  end if;

  -- Les modérateurs peuvent tout modifier
  if public.is_moderator() then
    return new;
  end if;

  if tg_op = 'INSERT' then
    new.is_verified := false;
    new.can_moderate_posts := false;
    new.has_blue_badge := false;
    new.blue_badge_status := 'none';
    new.blue_badge_expires_at := null;
    new.blue_badge_requested_at := null;
  else
    new.is_verified := old.is_verified;
    new.can_moderate_posts := old.can_moderate_posts;
    new.has_blue_badge := old.has_blue_badge;
    new.blue_badge_expires_at := old.blue_badge_expires_at;

    -- Le photographe peut seulement DEMANDER le badge (none -> pending)
    if new.blue_badge_status is distinct from old.blue_badge_status
       and not (
         coalesce(old.blue_badge_status, 'none') = 'none'
         and new.blue_badge_status = 'pending'
       ) then
      new.blue_badge_status := old.blue_badge_status;
    end if;
  end if;

  return new;
end;
$$;

drop trigger if exists photographers_protect_flags on public.photographers;
create trigger photographers_protect_flags
  before insert or update on public.photographers
  for each row execute function public.protect_photographer_flags();

-- Création du profil : seulement par l'utilisateur connecté, pour lui-même
drop policy if exists "Insertion propre profil" on public.photographers;
create policy "Insertion propre profil" on public.photographers
  for insert to authenticated
  with check (auth.uid() = id);

-- Doublon supprimé (la règle « Photographers update own profile » reste)
drop policy if exists "Modification propre profil" on public.photographers;

-- Les modérateurs peuvent modifier n'importe quel profil (Badge Bleu)
drop policy if exists "Moderateurs modifient les profils" on public.photographers;
create policy "Moderateurs modifient les profils" on public.photographers
  for update to authenticated
  using (public.is_moderator())
  with check (public.is_moderator());

commit;


-- ============================================================================
-- BLOC 2 — Photos : chacun ne peut envoyer / modifier / supprimer des fichiers
-- que dans SON dossier (avant, n'importe quel compte pouvait remplacer les
-- photos et les selfies des autres).
-- Dossiers utilisés par le site : <uid>/..., verifications/<uid>/...,
-- sales/<uid>/..., marketplace/<uid>/..., editorial/<uid>/...
-- ============================================================================
begin;

drop policy if exists "Authenticated upload portfolios" on storage.objects;
drop policy if exists "Authenticated update portfolios" on storage.objects;
drop policy if exists "Upload dans son propre dossier portfolios" on storage.objects;
drop policy if exists "Modification dans son propre dossier portfolios" on storage.objects;
drop policy if exists "Suppression dans son propre dossier portfolios" on storage.objects;

create policy "Upload dans son propre dossier portfolios" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'portfolios'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or (storage.foldername(name))[2] = auth.uid()::text
    )
  );

create policy "Modification dans son propre dossier portfolios" on storage.objects
  for update to authenticated
  using (
    bucket_id = 'portfolios'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or (storage.foldername(name))[2] = auth.uid()::text
    )
  )
  with check (
    bucket_id = 'portfolios'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or (storage.foldername(name))[2] = auth.uid()::text
    )
  );

create policy "Suppression dans son propre dossier portfolios" on storage.objects
  for delete to authenticated
  using (
    bucket_id = 'portfolios'
    and (
      (storage.foldername(name))[1] = auth.uid()::text
      or (storage.foldername(name))[2] = auth.uid()::text
    )
  );

commit;


-- ============================================================================
-- BLOC 3 — Nettoyage :
--  • l'ancienne table « stories » et l'ancien bucket « stories » ne sont plus
--    utilisés par le site, mais n'importe quel compte pouvait les modifier ;
--  • les notifications : on ne peut plus modifier que « lu / non lu ».
-- ============================================================================
begin;

drop policy if exists "Gestion stories utilisateurs authentifiés" on public.stories;
create policy "Moderateurs gerent les anciennes stories" on public.stories
  for all to authenticated
  using (public.is_moderator())
  with check (public.is_moderator());

drop policy if exists "Admin upload stories 13v9opf_0" on storage.objects;

revoke update on public.user_notifications from anon, authenticated;
grant update (is_read) on public.user_notifications to anon, authenticated;

commit;


-- ============================================================================
-- OPTIONNEL (à faire seulement si vos actus matériel ne sont PAS ajoutées par
-- un script utilisant la clé publique) : empêcher n'importe qui de publier de
-- fausses actus matériel.
-- ============================================================================
-- drop policy if exists "Insertion actus materiel" on public.gear_updates;
