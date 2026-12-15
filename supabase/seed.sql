-- FavScreen sample data: mostly Tamil films, plus Tamil web series and popular anime.
-- Run after schema.sql: SQL Editor -> New query -> paste -> Run.
-- Safe to run more than once: titles that already exist are skipped.
-- Tamil films get poster images from Wikipedia (see the update at the end).
-- Others are left empty and show a coloured placeholder; add image links with "Edit details".

insert into public.titles (kind, title, year, genre, description, created_by, updated_by)
select v.kind, v.title, v.year, v.genre, v.description, null, null
from (values
  -- Tamil movies
  ('movie', 'Vikram', 2022, 'Action',
   'A black-ops team led by Agent Amar hunts a group of masked killers, and the trail leads to a drug syndicate and a man everyone thought was dead. Directed by Lokesh Kanagaraj, starring Kamal Haasan.'),
  ('movie', 'Jailer', 2023, 'Action',
   'A retired jailer with a quiet family life goes after the idol-smuggling gang that targets his son. Directed by Nelson Dilipkumar, starring Rajinikanth.'),
  ('movie', 'Leo', 2023, 'Action',
   'A café owner in Himachal Pradesh is pulled back into violence when a gangster family insists he is the son they lost years ago. Directed by Lokesh Kanagaraj, starring Vijay.'),
  ('movie', 'Maharaja', 2024, 'Thriller',
   'A barber files a police complaint about a stolen dustbin, and his strange case slowly reveals a much darker story. Directed by Nithilan Saminathan, starring Vijay Sethupathi.'),
  ('movie', 'Amaran', 2024, 'War drama',
   'The life of Major Mukund Varadarajan of the Indian Army, from his love story to his service in Kashmir. Directed by Rajkumar Periasamy, starring Sivakarthikeyan and Sai Pallavi.'),
  ('movie', 'Jai Bhim', 2021, 'Legal drama',
   'A lawyer takes on the case of a tribal woman whose husband disappears from police custody. Directed by T. J. Gnanavel, starring Suriya.'),
  ('movie', 'Soorarai Pottru', 2020, 'Drama',
   'A former Air Force officer from a small village sets out to start a low-cost airline so ordinary people can fly. Directed by Sudha Kongara, starring Suriya.'),
  ('movie', 'Kaithi', 2019, 'Action',
   'A just-released prisoner on his way to meet his daughter is forced to drive a truck of poisoned police officers through a night of attacks. Directed by Lokesh Kanagaraj, starring Karthi.'),
  ('movie', 'Asuran', 2019, 'Action drama',
   'A farmer tries to protect his family after his son kills a powerful landlord, while memories of his own violent past return. Directed by Vetrimaaran, starring Dhanush.'),
  ('movie', 'Ponniyin Selvan: I', 2022, 'Historical',
   'Intrigue and rivalry in the Chola kingdom, adapted from Kalki Krishnamurthy''s novel. Directed by Mani Ratnam, with Vikram, Aishwarya Rai, Karthi, Jayam Ravi and Trisha.'),
  ('movie', '96', 2018, 'Romance',
   'Two school sweethearts meet again at a reunion twenty-two years later and spend one night remembering what might have been. Directed by C. Prem Kumar, starring Vijay Sethupathi and Trisha.'),
  ('movie', 'Vada Chennai', 2018, 'Crime',
   'A young carrom player in North Chennai is drawn into the gang wars of the area. Directed by Vetrimaaran, starring Dhanush.'),
  ('movie', 'Ratsasan', 2018, 'Thriller',
   'An aspiring filmmaker turned police officer tracks a serial killer who targets schoolgirls. Directed by Ram Kumar, starring Vishnu Vishal.'),
  ('movie', 'Super Deluxe', 2019, 'Drama',
   'Four stories in one Chennai day, linked by chance, guilt and some very strange events. Directed by Thiagarajan Kumararaja, with Vijay Sethupathi, Fahadh Faasil and Samantha.'),
  ('movie', 'Vikram Vedha', 2017, 'Thriller',
   'An honest cop hunting a gangster is told a series of stories by his target that blur right and wrong. Directed by Pushkar–Gayathri, starring R. Madhavan and Vijay Sethupathi.'),
  ('movie', 'Love Today', 2022, 'Romantic comedy',
   'A young couple''s families make them swap phones for a day before agreeing to the marriage, with chaotic results. Directed by and starring Pradeep Ranganathan.'),
  ('movie', 'Viduthalai Part 1', 2023, 'Crime drama',
   'A new police constable posted to a hill village is sent to help capture the leader of a separatist group. Directed by Vetrimaaran, starring Soori and Vijay Sethupathi.'),
  ('movie', 'Enthiran', 2010, 'Science fiction',
   'A scientist builds an advanced humanoid robot that develops emotions and falls in love with his fiancée. Directed by S. Shankar, starring Rajinikanth and Aishwarya Rai.'),

  -- Tamil web series
  ('web_series', 'Suzhal: The Vortex', 2022, 'Crime thriller',
   'A factory fire and a missing teenage girl shake a small hill town during its annual festival. Created by Pushkar–Gayathri, starring Kathir and Aishwarya Rajesh.'),
  ('web_series', 'Vilangu', 2022, 'Crime thriller',
   'A village police inspector investigates a body found in the forest while under pressure from all sides. Starring Vemal.'),
  ('web_series', 'Navarasa', 2021, 'Anthology',
   'Nine short films, each built around one of the nine emotions of Indian aesthetics, from Tamil cinema''s leading directors and actors.'),
  ('web_series', 'Vadhandhi: The Fable of Velonie', 2022, 'Crime thriller',
   'A police officer becomes obsessed with the murder of a young woman and the rumours that follow her. Starring S. J. Suryah.'),
  ('web_series', 'Ayali', 2023, 'Drama',
   'In a 1990s village where girls are married off as soon as they reach puberty, a teenage girl hides the truth so she can keep studying.'),
  ('web_series', 'Paper Rocket', 2022, 'Drama',
   'Strangers who meet at a grief-support group set off together on a road trip to fulfil each other''s wishes. Directed by Kiruthiga Udhayanidhi.'),

  -- Anime
  ('anime', 'Attack on Titan', 2013, 'Action',
   'Humanity lives behind giant walls to hide from man-eating Titans, until the walls are breached and Eren Yeager vows revenge.'),
  ('anime', 'Demon Slayer', 2019, 'Action',
   'After demons kill his family and turn his sister into one of them, Tanjiro trains to become a demon slayer and find a cure.'),
  ('anime', 'Jujutsu Kaisen', 2020, 'Supernatural',
   'A high-school student swallows a cursed finger and joins a school of sorcerers who fight curses.'),
  ('anime', 'One Piece', 1999, 'Adventure',
   'Monkey D. Luffy and his Straw Hat crew sail the Grand Line in search of the legendary treasure, the One Piece.'),
  ('anime', 'Naruto', 2002, 'Action',
   'A young ninja shunned by his village dreams of becoming Hokage, its strongest leader.'),
  ('anime', 'Death Note', 2006, 'Thriller',
   'A student finds a notebook that kills anyone whose name is written in it, and a brilliant detective sets out to stop him.')
) as v(kind, title, year, genre, description)
where not exists (
  select 1 from public.titles t where t.kind = v.kind and lower(t.title) = lower(v.title)
);

-- Poster images for the Tamil films (from their English Wikipedia articles).
-- Fills in posters only where none is set, so it never overwrites one you added yourself.
update public.titles t
set poster_url = v.poster_url
from (values
  ('Vikram', 'https://upload.wikimedia.org/wikipedia/en/9/93/Vikram_2022_poster.jpg'),
  ('Jailer', 'https://upload.wikimedia.org/wikipedia/en/c/cb/Jailer_2023_Tamil_film_poster.jpg'),
  ('Leo', 'https://upload.wikimedia.org/wikipedia/en/7/75/Leo_%282023_Indian_film%29.jpg'),
  ('Maharaja', 'https://upload.wikimedia.org/wikipedia/en/8/82/Maharaja_2024_film_poster.jpg'),
  ('Amaran', 'https://upload.wikimedia.org/wikipedia/en/5/54/Amaran_2024_poster.jpg'),
  ('Jai Bhim', 'https://upload.wikimedia.org/wikipedia/en/a/ad/Jai_Bhim_film_poster.jpg'),
  ('Soorarai Pottru', 'https://upload.wikimedia.org/wikipedia/en/6/61/Soorarai_Pottru.JPG'),
  ('Kaithi', 'https://upload.wikimedia.org/wikipedia/en/7/79/Kaithi_2019_poster.jpg'),
  ('Asuran', 'https://upload.wikimedia.org/wikipedia/en/7/78/Asuran_2019_poster.jpg'),
  ('Ponniyin Selvan: I', 'https://upload.wikimedia.org/wikipedia/en/c/c3/Ponniyin_Selvan_I.jpg'),
  ('96', 'https://upload.wikimedia.org/wikipedia/en/c/c4/%2796_film_poster.jpg'),
  ('Vada Chennai', 'https://upload.wikimedia.org/wikipedia/en/2/2c/Vada_Chennai.jpg'),
  ('Ratsasan', 'https://upload.wikimedia.org/wikipedia/en/7/77/Ratsasan_poster.jpg'),
  ('Super Deluxe', 'https://upload.wikimedia.org/wikipedia/en/a/a1/Super_Deluxe_film_poster.jpg'),
  ('Vikram Vedha', 'https://upload.wikimedia.org/wikipedia/en/0/03/Vikram_Vedha_poster.jpg'),
  ('Love Today', 'https://upload.wikimedia.org/wikipedia/en/3/33/Love_Today_2022_poster.jpg'),
  ('Viduthalai Part 1', 'https://upload.wikimedia.org/wikipedia/en/3/38/Viduthalai_Part_1.jpg'),
  ('Enthiran', 'https://upload.wikimedia.org/wikipedia/en/0/0f/Enthiran_poster.jpg')
) as v(title, poster_url)
where t.kind = 'movie' and lower(t.title) = lower(v.title) and t.poster_url is null;
