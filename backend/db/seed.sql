-- Seed data for Job Fair Platform

-- Companies
INSERT INTO companies (id, name, industry, description, logo_url, open_positions) VALUES
('c1000000-0000-0000-0000-000000000001', 'TechHub Berlin', 'Technology', 'Leading European software development company specializing in AI and machine learning solutions.', 'https://picsum.photos/seed/techhub/80/80', 12),
('c1000000-0000-0000-0000-000000000002', 'DataCraft Solutions', 'Technology', 'Data analytics and cloud infrastructure provider serving enterprises across Europe.', 'https://picsum.photos/seed/datacraft/80/80', 8),
('c1000000-0000-0000-0000-000000000003', 'Amsterdam Ventures', 'Finance', 'Fintech startup revolutionizing digital payments and blockchain solutions in Europe.', 'https://picsum.photos/seed/amsvnt/80/80', 15),
('c1000000-0000-0000-0000-000000000004', 'Madrid Capital Group', 'Finance', 'International banking and investment services with presence across Southern Europe.', 'https://picsum.photos/seed/madcap/80/80', 25),
('c1000000-0000-0000-0000-000000000005', 'Budapest Design Studio', 'Creative', 'Award-winning design and branding agency working with global brands from Central Europe.', 'https://picsum.photos/seed/bpdesign/80/80', 6),
('c1000000-0000-0000-0000-000000000006', 'Nordic Robotics', 'Technology', 'R&D focused company developing cutting-edge IoT and robotics solutions for European markets.', 'https://picsum.photos/seed/nordic/80/80', 10),
('c1000000-0000-0000-0000-000000000007', 'Berlin Consulting Group', 'Consulting', 'Strategic management consulting firm serving Fortune 500 companies across EMEA.', 'https://picsum.photos/seed/berconsult/80/80', 18),
('c1000000-0000-0000-0000-000000000008', 'FinTech Ventures', 'Finance', 'Investment firm focused on early-stage fintech and blockchain startups across Europe.', 'https://picsum.photos/seed/fintechv/80/80', 9)
ON CONFLICT (id) DO NOTHING;

-- Job Fairs
INSERT INTO job_fairs (id, title, description, date, location, image_url, companies_count, attendees_count) VALUES
('f1000000-0000-0000-0000-000000000001', 'Berlin Tech Career Fair 2026', 'Connect with leading tech companies and explore exciting career opportunities in software development, data science, AI, and more across Europe.', '2026-03-25', 'Berlin Congress Center, Germany', 'https://picsum.photos/seed/berlin-gate/800/450', 85, 2500),
('f1000000-0000-0000-0000-000000000002', 'Amsterdam Innovation Summit', 'Meet innovative startups and scale-ups seeking talented professionals in tech, finance, and creative industries.', '2026-04-10', 'RAI Amsterdam, Netherlands', 'https://picsum.photos/seed/amsterdam-canal/800/450', 62, 1800),
('f1000000-0000-0000-0000-000000000003', 'Madrid Finance & Business Expo', 'Explore opportunities with top financial institutions, consulting firms, and multinational corporations.', '2026-04-22', 'IFEMA Madrid, Spain', 'https://picsum.photos/seed/madrid-city/800/450', 40, 1200),
('f1000000-0000-0000-0000-000000000004', 'Budapest Creative & Digital Fair', 'Connect with companies in design, marketing, game development, and digital media across Central Europe.', '2026-05-05', 'Hungexpo Budapest, Hungary', 'https://picsum.photos/seed/budapest-night/800/450', 35, 900)
ON CONFLICT (id) DO NOTHING;

-- Jobs
INSERT INTO jobs (title, description, salary, location, company_id, employment_type, requirements) VALUES
('Senior Software Engineer', 'We are seeking an experienced software engineer to join our AI team and work on cutting-edge machine learning applications.', '€70,000 - €95,000', 'Berlin, Germany', 'c1000000-0000-0000-0000-000000000001', 'Full-time', ARRAY['5+ years of software development experience', 'Strong proficiency in Python and TensorFlow', 'Experience with distributed systems', 'Experience with cloud platforms (AWS/GCP)']),
('Data Scientist', 'Join our analytics team to develop predictive models and extract insights from large-scale datasets.', '€65,000 - €85,000', 'Remote (EU)', 'c1000000-0000-0000-0000-000000000002', 'Full-time', ARRAY['MS or PhD in Statistics, Computer Science, or related field', 'Experience with SQL, Python, and R', 'Strong background in statistical modeling', 'Experience with big data tools']),
('Blockchain Developer', 'Build decentralized applications and smart contracts for our innovative fintech platform.', '€75,000 - €100,000', 'Amsterdam, Netherlands', 'c1000000-0000-0000-0000-000000000003', 'Full-time', ARRAY['Experience with Solidity and Ethereum', '3+ years of blockchain development', 'Understanding of DeFi protocols', 'Familiarity with Web3.js or ethers.js']),
('UX/UI Designer', 'Create beautiful and intuitive digital experiences for our global client portfolio.', '€55,000 - €75,000', 'Budapest, Hungary', 'c1000000-0000-0000-0000-000000000005', 'Full-time', ARRAY['Portfolio demonstrating strong UI/UX skills', 'Proficiency in Figma and Adobe XD', 'Experience with user research and testing']),
('Management Consultant', 'Work with C-suite executives to solve complex business challenges across multiple industries.', '€80,000 - €110,000', 'Madrid, Spain', 'c1000000-0000-0000-0000-000000000007', 'Full-time', ARRAY['MBA or equivalent advanced degree', '4+ years of consulting experience', 'Strong analytical and presentation skills']),
('IoT Engineer', 'Design and implement embedded systems and IoT solutions for industrial robotics applications.', '€70,000 - €90,000', 'Stockholm, Sweden', 'c1000000-0000-0000-0000-000000000006', 'Full-time', ARRAY['Experience with embedded C/C++', 'Knowledge of MQTT and IoT protocols', 'Background in robotics or automation']);
