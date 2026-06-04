insert into public.subjects (id, name, description) values
  ('quantitative-aptitude', 'Quantitative Aptitude', 'Build calculation speed, arithmetic accuracy, and shortcut-based problem solving.'),
  ('reasoning', 'Reasoning Ability', 'Sharpen logical thinking, patterns, and exam-style puzzle solving.'),
  ('english', 'English Language', 'Improve grammar, comprehension, vocabulary, and sentence accuracy.'),
  ('banking-awareness', 'Banking Awareness', 'Learn banking terms, RBI policies, and financial system basics.'),
  ('computer-knowledge', 'Computer Knowledge', 'Cover computer basics, software, hardware, networking, and internet terms.'),
  ('current-affairs', 'Current Affairs', 'Stay updated with recent banking, economic, and national developments.')
on conflict (id) do update
set name = excluded.name,
    description = excluded.description;
