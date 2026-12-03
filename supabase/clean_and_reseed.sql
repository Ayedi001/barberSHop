-- ============================================================================
-- BarberCraft — Nettoyage complet & Création des Comptes, Profils & Données
-- Exécuter dans : Supabase Dashboard -> SQL Editor -> New Query -> Run
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Nettoyer toutes les données existantes (tables applicatives + comptes auth)
TRUNCATE TABLE
  public.notifications,
  public.reports,
  public.contact_messages,
  public.appointments,
  public.booking_requests,
  public.payments,
  public.reviews,
  public.galleries,
  public.barber_services,
  public.barber_clients,
  public.clients,
  public.barbers,
  public.user_roles,
  public.profiles
CASCADE;

DELETE FROM auth.identities;
DELETE FROM auth.users;

-- 2. Créer les comptes utilisateurs (auth.users + auth.identities)
--    Le trigger on_auth_user_created crée automatiquement public.profiles,
--    public.user_roles et les entrées de base dans public.barbers.
DO $$
DECLARE
  v_admin_id   uuid := '10000000-0000-0000-0000-000000000001';
  v_b1_user_id uuid := '20000000-0000-0000-0000-000000000001';
  v_b2_user_id uuid := '20000000-0000-0000-0000-000000000002';
  v_b3_user_id uuid := '20000000-0000-0000-0000-000000000003';
  v_b4_user_id uuid := '20000000-0000-0000-0000-000000000004';
  v_b5_user_id uuid := '20000000-0000-0000-0000-000000000005';
  v_c1_user_id uuid := '30000000-0000-0000-0000-000000000001';
  v_c2_user_id uuid := '30000000-0000-0000-0000-000000000002';

  v_b1_id uuid;
  v_b2_id uuid;
  v_b3_id uuid;
  v_b4_id uuid;
  v_b5_id uuid;

  v_client_1 uuid;
  v_client_2 uuid;
BEGIN
  -- 2.1 Insertion dans auth.users
  INSERT INTO auth.users (
    instance_id, id, aud, role, email, encrypted_password,
    email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
    created_at, updated_at,
    confirmation_token, email_change, email_change_token_new, recovery_token
  ) VALUES
    -- Super Admin
    (
      '00000000-0000-0000-0000-000000000000', v_admin_id, 'authenticated', 'authenticated',
      'admin@barbercraft.tn', crypt('Admin1234!', gen_salt('bf')),
      now(), '{"provider":"email","providers":["email"]}'::jsonb,
      '{"full_name":"Admin BarberCraft","role":"admin","phone":"+216 71 000 000","city":"Tunis"}'::jsonb,
      now(), now(), '', '', '', ''
    ),
    -- Barbier 1 : Rayen Mansour
    (
      '00000000-0000-0000-0000-000000000000', v_b1_user_id, 'authenticated', 'authenticated',
      'rayen@royalblade.tn', crypt('Barber1234!', gen_salt('bf')),
      now(), '{"provider":"email","providers":["email"]}'::jsonb,
      '{"full_name":"Rayen Mansour","role":"barber","salon_name":"The Royal Blade — Private Barber Lounge","phone":"+216 71 888 123","city":"Tunis"}'::jsonb,
      now(), now(), '', '', '', ''
    ),
    -- Barbier 2 : Adam Khemir
    (
      '00000000-0000-0000-0000-000000000000', v_b2_user_id, 'authenticated', 'authenticated',
      'adam@atelier97.tn', crypt('Barber1234!', gen_salt('bf')),
      now(), '{"provider":"email","providers":["email"]}'::jsonb,
      '{"full_name":"Adam Khemir","role":"barber","salon_name":"Atelier 97 — Grooming Club","phone":"+216 71 777 456","city":"Carthage"}'::jsonb,
      now(), now(), '', '', '', ''
    ),
    -- Barbier 3 : Tarek Ben Amor
    (
      '00000000-0000-0000-0000-000000000000', v_b3_user_id, 'authenticated', 'authenticated',
      'tarek@blackdiamond.tn', crypt('Barber1234!', gen_salt('bf')),
      now(), '{"provider":"email","providers":["email"]}'::jsonb,
      '{"full_name":"Tarek Ben Amor","role":"barber","salon_name":"Black Diamond Barber Studio","phone":"+216 72 222 333","city":"Hammamet"}'::jsonb,
      now(), now(), '', '', '', ''
    ),
    -- Barbier 4 : Nassim Bouazizi
    (
      '00000000-0000-0000-0000-000000000000', v_b4_user_id, 'authenticated', 'authenticated',
      'nassim@prestigefade.tn', crypt('Barber1234!', gen_salt('bf')),
      now(), '{"provider":"email","providers":["email"]}'::jsonb,
      '{"full_name":"Nassim Bouazizi","role":"barber","salon_name":"Prestige Barber & Lounge","phone":"+216 73 333 999","city":"Sousse"}'::jsonb,
      now(), now(), '', '', '', ''
    ),
    -- Barbier 5 : Fares Chahed
    (
      '00000000-0000-0000-0000-000000000000', v_b5_user_id, 'authenticated', 'authenticated',
      'fares@oldschool.tn', crypt('Barber1234!', gen_salt('bf')),
      now(), '{"provider":"email","providers":["email"]}'::jsonb,
      '{"full_name":"Fares Chahed","role":"barber","salon_name":"Old School Barber & Co.","phone":"+216 72 444 888","city":"Bizerte"}'::jsonb,
      now(), now(), '', '', '', ''
    ),
    -- Client 1 : Youssef Trabelsi
    (
      '00000000-0000-0000-0000-000000000000', v_c1_user_id, 'authenticated', 'authenticated',
      'youssef.client@barbercraft.tn', crypt('Client1234!', gen_salt('bf')),
      now(), '{"provider":"email","providers":["email"]}'::jsonb,
      '{"full_name":"Youssef Trabelsi","role":"client","phone":"+216 98 111 444","city":"Tunis"}'::jsonb,
      now(), now(), '', '', '', ''
    ),
    -- Client 2 : Sami Ben Salem
    (
      '00000000-0000-0000-0000-000000000000', v_c2_user_id, 'authenticated', 'authenticated',
      'sami.client@barbercraft.tn', crypt('Client1234!', gen_salt('bf')),
      now(), '{"provider":"email","providers":["email"]}'::jsonb,
      '{"full_name":"Sami Ben Salem","role":"client","phone":"+216 55 222 555","city":"Carthage"}'::jsonb,
      now(), now(), '', '', '', ''
    );

  -- 2.2 Insertion dans auth.identities (requis par Supabase Auth pour la connexion email/mot de passe)
  INSERT INTO auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
  SELECT
    gen_random_uuid(),
    u.id,
    u.id::text,
    jsonb_build_object('sub', u.id::text, 'email', u.email, 'email_verified', true, 'phone_verified', false),
    'email',
    now(),
    now(),
    now()
  FROM auth.users u;

  -- 2.3 Enrichir les avatars dans public.profiles
  UPDATE public.profiles SET avatar_url = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80' WHERE id = v_b1_user_id;
  UPDATE public.profiles SET avatar_url = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80' WHERE id = v_b2_user_id;
  UPDATE public.profiles SET avatar_url = 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80' WHERE id = v_b3_user_id;
  UPDATE public.profiles SET avatar_url = 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80' WHERE id = v_b4_user_id;
  UPDATE public.profiles SET avatar_url = 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80' WHERE id = v_b5_user_id;

  -- 3. Mettre à jour / insérer les fiches complètes dans public.barbers (liées aux user_id)
  INSERT INTO public.barbers (
    user_id, slug, salon_name, first_name, last_name, city, address, phone, whatsapp, email, instagram,
    short_bio, bio, avatar_url, cover_url, experience_years, rating, review_count, services, availability, accepting_bookings, status
  ) VALUES
    (
      v_b1_user_id, 'rayen-royal-blade', 'The Royal Blade — Private Barber Lounge', 'Rayen', 'Mansour', 'Tunis',
      'Immeuble Platinum, Les Berges du Lac 2, Tunis', '+216 71 888 123', '+216 98 222 333', 'rayen@royalblade.tn', '@royalblade_lounge',
      'Maître artisan barbier formé à Milan. Dégradés chirurgicaux, rituels barbe vapeur et soins sur-mesure.',
      'Plongez dans l''expérience ultime du grooming masculin aux Berges du Lac 2. Dans un espace intimiste associant marbre noir et boiseries chaudes, Rayen propose un service d''orfèvre : consultation visagiste personnalisée, rasage traditionnel à la lame japonaise et soins détoxifiants pour peau et cuir chevelu.',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1000&q=80',
      11, 4.98, 194,
      ARRAY['Coupe Signature Skin Fade & Shampoing', 'Rituel Barbe Royale & Bain de Vapeur', 'Combo VIP Coupe + Barbe + Masque Noir', 'Soin Capillaire Kératine Revitalisant'],
      '[{"day": "Mardi - Samedi", "hours": "10:00 - 21:00"}, {"day": "Dimanche", "hours": "10:00 - 18:00"}]'::jsonb,
      true, 'active'
    ),
    (
      v_b2_user_id, 'adam-atelier-97', 'Atelier 97 — Grooming Club', 'Adam', 'Khemir', 'Carthage',
      '15 Avenue Habib Bourguiba, Carthage Byrsa, Tunis', '+216 71 777 456', '+216 55 444 888', 'adam@atelier97.tn', '@atelier97_barber',
      'Créateur de textures contemporaines, ciseaux japonais, taper fade & designs géométriques.',
      'Situé sur les hauteurs mythiques de Carthage, Atelier 97 conjugue tradition barbier et avant-garde urbaine. Adam sculpte chaque coupe selon l''architecture du visage avec du matériel stérilisé de dernière génération.',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=1000&q=80',
      9, 4.95, 142,
      ARRAY['Coupe Taper Fade & Texture Moderne', 'Taille de Barbe & Finition Rasoir', 'Pack Marié Prestige Byrsa', 'Décoloration & Reflets Polaires'],
      '[{"day": "Lundi - Samedi", "hours": "09:30 - 20:30"}]'::jsonb,
      true, 'active'
    ),
    (
      v_b3_user_id, 'tarek-black-diamond', 'Black Diamond Barber Studio', 'Tarek', 'Ben Amor', 'Hammamet',
      'Boulevard des Hôtels, Hammamet Nord, Nabeul', '+216 72 222 333', '+216 26 555 666', 'tarek@blackdiamond.tn', '@blackdiamond_hammamet',
      'L''art du rasage à l''ancienne, serviette chaude mentholée et soins relaxants du visage.',
      'Aux portes de la Méditerranée à Hammamet, Black Diamond offre un sanctuaire de détente dédié à l''homme moderne. Fauteuils massants hydrauliques, café expresso de bienvenue et protocole barbe complet aux huiles d''argan bio.',
      'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1000&q=80',
      14, 4.93, 128,
      ARRAY['Coupe Dégradé Ciseaux & Tondeuse', 'Sculpture de Barbe & Huile d''Argan', 'Formule Relax Coupe + Barbe + Serviette Chaude', 'Gommage Exfoliant Visage & Argile'],
      '[{"day": "Tous les jours", "hours": "10:00 - 22:00"}]'::jsonb,
      true, 'active'
    ),
    (
      v_b4_user_id, 'nassim-prestige-fade', 'Prestige Barber & Lounge', 'Nassim', 'Bouazizi', 'Sousse',
      'Boulevard du 14 Janvier, Corniche, Sousse', '+216 73 333 999', '+216 94 777 111', 'nassim@prestigefade.tn', '@prestige_barber_sousse',
      'Le spot référence pour dégradés américains, hair art et soins express sur la Corniche.',
      'Idéalement situé sur la corniche de Sousse, Nassim et son équipe vous reçoivent dans une atmosphère énergique et professionnelle. Spécialiste des finitions nettes, taper précis et rituels serviette chaude.',
      'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1000&q=80',
      8, 4.96, 176,
      ARRAY['Coupe Dégradé Flou / Low Fade', 'Taille de Barbe Précision & Cire', 'Pack Duo VIP Coupe + Soin', 'Masque Purifiant au Charbon Actif'],
      '[{"day": "Mardi - Dimanche", "hours": "10:00 - 21:30"}]'::jsonb,
      true, 'active'
    ),
    (
      v_b5_user_id, 'fares-oldschool-co', 'Old School Barber & Co.', 'Fares', 'Chahed', 'Bizerte',
      '8 Rue Habib Thameur, Vieux Port, Bizerte', '+216 72 444 888', '+216 29 111 444', 'fares@oldschool.tn', '@oldschool_bizerte',
      'Authenticité, coupes rétro intemporelles et rasage coupe-chou avec finitions talc & menthol.',
      'Face au Vieux Port de Bizerte, plongez dans l''héritage authentique des barbiers traditionnels. Fares maîtrise à la perfection les coupes classiques aux ciseaux, le rasage au coupe-chou et le soin de la barbe longue.',
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=1000&q=80',
      16, 4.92, 110,
      ARRAY['Coupe Classique Vintage Ciseaux', 'Rasage Traditionnel Coupe-Chou', 'Soin Barbe Longue & Baume Boisé', 'Pack Complet Old School'],
      '[{"day": "Lundi - Samedi", "hours": "08:30 - 19:30"}]'::jsonb,
      true, 'active'
    )
  ON CONFLICT (user_id) DO UPDATE SET
    slug = EXCLUDED.slug,
    salon_name = EXCLUDED.salon_name,
    first_name = EXCLUDED.first_name,
    last_name = EXCLUDED.last_name,
    city = EXCLUDED.city,
    address = EXCLUDED.address,
    phone = EXCLUDED.phone,
    whatsapp = EXCLUDED.whatsapp,
    email = EXCLUDED.email,
    instagram = EXCLUDED.instagram,
    short_bio = EXCLUDED.short_bio,
    bio = EXCLUDED.bio,
    avatar_url = EXCLUDED.avatar_url,
    cover_url = EXCLUDED.cover_url,
    experience_years = EXCLUDED.experience_years,
    rating = EXCLUDED.rating,
    review_count = EXCLUDED.review_count,
    services = EXCLUDED.services,
    availability = EXCLUDED.availability,
    accepting_bookings = EXCLUDED.accepting_bookings,
    status = EXCLUDED.status;

  -- Récupérer les UUID réels des 5 barbiers
  SELECT id INTO v_b1_id FROM public.barbers WHERE user_id = v_b1_user_id;
  SELECT id INTO v_b2_id FROM public.barbers WHERE user_id = v_b2_user_id;
  SELECT id INTO v_b3_id FROM public.barbers WHERE user_id = v_b3_user_id;
  SELECT id INTO v_b4_id FROM public.barbers WHERE user_id = v_b4_user_id;
  SELECT id INTO v_b5_id FROM public.barbers WHERE user_id = v_b5_user_id;

  -- 4. Insérer les prestations pour chaque salon
  INSERT INTO public.barber_services (barber_id, name, description, duration_minutes, price, category, position, is_active)
  VALUES
    (v_b1_id, 'Coupe Signature Skin Fade & Shampoing', 'Dégradé américain sur-mesure au rasoir japonais, ciseaux de précision, shampoing relaxant et coiffage.', 30, 25, 'coupe', 1, true),
    (v_b1_id, 'Rituel Barbe Royale & Serviette Chaude', 'Sculpture millimétrée, contours au rasoir coupe-chou, rituel serviette chaude aux huiles essentielles.', 20, 18, 'barbe', 2, true),
    (v_b1_id, 'Combo VIP : Coupe + Barbe + Masque Noir', 'Le soin complet : coupe dégradé, taille de barbe rituel complet, masque purifiant visage et coiffage.', 50, 45, 'combo', 3, true),
    (v_b1_id, 'Soin Visage Vapeur & Gommage Exfoliant', 'Bain de vapeur à l''ozone purifiant, gommage doux et crème hydratante apaisante.', 25, 25, 'soin', 4, true),
    (v_b1_id, 'Pack Marié Prestige & Soin Complet', 'Séance privatisée VIP : coupe, barbe, rituel complet soin du visage et finitions d''exception.', 75, 95, 'combo', 5, true),

    (v_b2_id, 'Coupe Taper Fade & Texture Moderne', 'Taper fade précis avec travail de texture aux ciseaux japonais.', 30, 28, 'coupe', 1, true),
    (v_b2_id, 'Taille de Barbe & Finition Rasoir', 'Traçage géométrique et huile sèche nourrissante.', 20, 18, 'barbe', 2, true),
    (v_b2_id, 'Pack Marié Prestige Byrsa', 'Préparation complète sur-mesure en salon privatisé.', 75, 90, 'combo', 3, true),

    (v_b3_id, 'Coupe Dégradé Ciseaux & Tondeuse', 'Coupe personnalisée avec shampoing rafraîchissant.', 30, 22, 'coupe', 1, true),
    (v_b3_id, 'Sculpture de Barbe & Huile d''Argan', 'Taille et soin hydratant à l''huile d''argan bio.', 20, 15, 'barbe', 2, true),
    (v_b3_id, 'Formule Relax Coupe + Barbe + Serviette Chaude', 'Moment détente complet avec serviette chaude mentholée.', 45, 38, 'combo', 3, true),

    (v_b4_id, 'Coupe Dégradé Flou / Low Fade', 'Dégradé flou haute précision et coiffage mat.', 30, 24, 'coupe', 1, true),
    (v_b4_id, 'Pack Duo VIP Coupe + Soin', 'Coupe tendance et masque purifiant au charbon actif.', 45, 40, 'combo', 2, true),

    (v_b5_id, 'Coupe Classique Vintage Ciseaux', 'Coupe traditionnelle travaillée aux ciseaux.', 30, 20, 'coupe', 1, true),
    (v_b5_id, 'Rasage Traditionnel Coupe-Chou', 'Rasage à l''ancienne mousse chaude, blaireau et serviette mentholée.', 25, 18, 'barbe', 2, true);

  -- 5. Insérer les galeries photos
  INSERT INTO public.galleries (barber_id, image_url, caption, position)
  VALUES
    (v_b1_id, 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1000&q=80', 'Skin fade texturé & finitions au rasoir', 1),
    (v_b1_id, 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=80', 'Sculpture de barbe et contours nets', 2),
    (v_b1_id, 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=1000&q=80', 'Espace lounge intimiste & fauteuils vintage', 3),
    (v_b1_id, 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1000&q=80', 'Rituel serviette chaude et bain de vapeur', 4),
    (v_b1_id, 'https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=1000&q=80', 'Matériel professionnel stérilisé', 5),
    (v_b1_id, 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=1000&q=80', 'Coiffage aux poudres texturisantes mates', 6);

  -- 6. Insérer des clients, rendez-vous, demandes et paiements d'exemple pour Rayen (Barbier 1)
  INSERT INTO public.clients (barber_id, user_id, full_name, phone, email, city, preferred_style, notes, total_visits, status)
  VALUES (v_b1_id, v_c1_user_id, 'Youssef Trabelsi', '+216 98 111 444', 'youssef.client@barbercraft.tn', 'Tunis', 'Skin Fade + Barbe courte', 'Client VIP, préfère créneau fin d''après-midi.', 8, 'vip')
  RETURNING id INTO v_client_1;

  INSERT INTO public.clients (barber_id, user_id, full_name, phone, email, city, preferred_style, notes, total_visits, status)
  VALUES (v_b1_id, v_c2_user_id, 'Sami Ben Salem', '+216 55 222 555', 'sami.client@barbercraft.tn', 'Carthage', 'Taper Fade naturel', 'Cire mate légère uniquement.', 4, 'active')
  RETURNING id INTO v_client_2;

  INSERT INTO public.appointments (barber_id, client_id, client_user_id, client_name, client_phone, client_email, service_name, duration_minutes, price, starts_at, ends_at, status, notes)
  VALUES
    (v_b1_id, v_client_1, v_c1_user_id, 'Youssef Trabelsi', '+216 98 111 444', 'youssef.client@barbercraft.tn', 'Combo VIP : Coupe + Barbe + Masque Noir', 50, 45, now() + interval '2 hours', now() + interval '2 hours 50 minutes', 'confirmed', 'Habitué'),
    (v_b1_id, v_client_2, v_c2_user_id, 'Sami Ben Salem', '+216 55 222 555', 'sami.client@barbercraft.tn', 'Coupe Signature Skin Fade & Shampoing', 30, 25, now() - interval '3 days', now() - interval '3 days' + interval '30 minutes', 'completed', 'Payé par carte');

  INSERT INTO public.booking_requests (barber_id, client_user_id, client_name, client_phone, client_email, service_name, desired_date, desired_time, price, notes, status)
  VALUES
    (v_b1_id, v_c2_user_id, 'Sami Ben Salem', '+216 55 222 555', 'sami.client@barbercraft.tn', 'Rituel Barbe Royale & Serviette Chaude', current_date + 1, '17:00', 18, 'Si possible à 17h précises', 'pending');

  INSERT INTO public.payments (barber_id, client_id, amount, method, note, paid_at)
  VALUES
    (v_b1_id, v_client_1, 45, 'cash', 'Combo VIP : Coupe + Barbe + Masque Noir', now() - interval '5 days'),
    (v_b1_id, v_client_2, 25, 'card', 'Coupe Signature Skin Fade & Shampoing', now() - interval '3 days');

  -- 7. Insérer des avis vérifiés
  INSERT INTO public.reviews (barber_id, client_user_id, author_name, rating, comment)
  VALUES
    (v_b1_id, v_c1_user_id, 'Youssef Trabelsi', 5, 'Le meilleur salon sans hésiter ! Ponctualité remarquable, ambiance lounge relaxante et un dégradé d''une précision chirurgicale.'),
    (v_b1_id, v_c2_user_id, 'Sami Ben Salem', 5, 'Salon ultra propre, matériel irréprochable et ponctualité exemplaire. Prise de rendez-vous en ligne en 30 secondes chrono !'),
    (v_b2_id, v_c1_user_id, 'Youssef Trabelsi', 5, 'Adam maîtrise parfaitement les ciseaux et les dégradés modernes. Cadre magnifique à Carthage.');
END $$;
