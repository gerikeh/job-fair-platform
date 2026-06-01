-- Add rich company detail columns
ALTER TABLE companies ADD COLUMN IF NOT EXISTS location VARCHAR(200);
ALTER TABLE companies ADD COLUMN IF NOT EXISTS website VARCHAR(300);
ALTER TABLE companies ADD COLUMN IF NOT EXISTS founded_year INT;
ALTER TABLE companies ADD COLUMN IF NOT EXISTS company_size VARCHAR(50);
ALTER TABLE companies ADD COLUMN IF NOT EXISTS salary_range VARCHAR(100);
ALTER TABLE companies ADD COLUMN IF NOT EXISTS benefits TEXT[];

-- Update each company with rich details
UPDATE companies SET
  location      = 'Berlin, Germany',
  website       = 'www.techhub-berlin.de',
  founded_year  = 2012,
  company_size  = '500–1,000',
  salary_range  = '€55,000 – €120,000',
  benefits      = ARRAY['Health Insurance','Stock Options','Remote Work','Gym Membership','Annual Learning Budget','Team Retreats']
WHERE id = 'c1000000-0000-0000-0000-000000000001';

UPDATE companies SET
  location      = 'Amsterdam, Netherlands',
  website       = 'www.datacraftsolutions.eu',
  founded_year  = 2015,
  company_size  = '100–500',
  salary_range  = '€50,000 – €95,000',
  benefits      = ARRAY['Health Insurance','Flexible Hours','Remote Work','Company Laptop','Training Budget','Free Lunch']
WHERE id = 'c1000000-0000-0000-0000-000000000002';

UPDATE companies SET
  location      = 'Amsterdam, Netherlands',
  website       = 'www.amsterdamventures.io',
  founded_year  = 2018,
  company_size  = '50–200',
  salary_range  = '€65,000 – €110,000',
  benefits      = ARRAY['Equity Package','Health Insurance','Flexible Working','Travel Allowance','Team Events','Modern Office']
WHERE id = 'c1000000-0000-0000-0000-000000000003';

UPDATE companies SET
  location      = 'Madrid, Spain',
  website       = 'www.madridcapital.es',
  founded_year  = 1998,
  company_size  = '1,000–5,000',
  salary_range  = '€45,000 – €130,000',
  benefits      = ARRAY['Pension Plan','Health Insurance','Cafeteria','Company Car','Bonus Program','International Transfers']
WHERE id = 'c1000000-0000-0000-0000-000000000004';

UPDATE companies SET
  location      = 'Budapest, Hungary',
  website       = 'www.budapestdesign.hu',
  founded_year  = 2016,
  company_size  = '20–100',
  salary_range  = '€35,000 – €70,000',
  benefits      = ARRAY['Flexible Hours','Remote Work','Learning Budget','Design Conferences','Creative Environment','Free Coffee']
WHERE id = 'c1000000-0000-0000-0000-000000000005';

UPDATE companies SET
  location      = 'Stockholm, Sweden',
  website       = 'www.nordicrobotics.se',
  founded_year  = 2014,
  company_size  = '100–300',
  salary_range  = '€60,000 – €100,000',
  benefits      = ARRAY['Health Insurance','Stock Options','Remote Work','Gym Membership','Patent Bonuses','Innovation Days']
WHERE id = 'c1000000-0000-0000-0000-000000000006';

UPDATE companies SET
  location      = 'Berlin, Germany',
  website       = 'www.berlinconsulting.de',
  founded_year  = 2005,
  company_size  = '200–800',
  salary_range  = '€70,000 – €150,000',
  benefits      = ARRAY['Performance Bonuses','Health Insurance','Company Car','International Travel','Training Budget','Partner Track']
WHERE id = 'c1000000-0000-0000-0000-000000000007';

UPDATE companies SET
  location      = 'London, United Kingdom',
  website       = 'www.fintechventures.co.uk',
  founded_year  = 2019,
  company_size  = '30–100',
  salary_range  = '€60,000 – €120,000',
  benefits      = ARRAY['Equity Package','Health Insurance','Flexible Work','Conference Budget','Team Retreats','Modern Office']
WHERE id = 'c1000000-0000-0000-0000-000000000008';
