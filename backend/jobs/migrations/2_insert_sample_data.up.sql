-- Insert sample companies
INSERT INTO companies (name, description, website, logo_url, sustainability_score, certifications, carbon_neutral, remote_friendly) VALUES
('SolarTech Solutions', 'Leading provider of solar energy solutions for residential and commercial properties. We are committed to making clean energy accessible to everyone.', 'https://solartech.example.com', 'https://example.com/logos/solartech.png', 95, ARRAY['B Corp', 'Carbon Neutral', 'ISO 14001'], true, true),
('Green Future Consulting', 'Environmental consulting firm specializing in sustainability strategy, carbon footprint reduction, and green building certification.', 'https://greenfuture.example.com', 'https://example.com/logos/greenfuture.png', 88, ARRAY['LEED', 'ISO 14001', 'B Corp'], true, false),
('EcoAnalytics', 'Data science company focused on environmental analytics and climate modeling to help organizations make data-driven sustainability decisions.', 'https://ecoanalytics.example.com', 'https://example.com/logos/ecoanalytics.png', 92, ARRAY['Fair Trade', 'Energy Star', 'Carbon Neutral'], true, true),
('WindPower Dynamics', 'Wind energy development and maintenance company with projects across North America and Europe.', 'https://windpower.example.com', 'https://example.com/logos/windpower.png', 89, ARRAY['ISO 14001', 'Carbon Neutral'], true, true),
('Sustainable Agriculture Co', 'Organic farming and sustainable agriculture solutions provider focused on regenerative farming practices.', 'https://sustagri.example.com', 'https://example.com/logos/sustagri.png', 85, ARRAY['Organic', 'Fair Trade', 'B Corp'], false, false),
('CleanTech Innovations', 'Technology startup developing innovative solutions for waste reduction and circular economy initiatives.', 'https://cleantech.example.com', 'https://example.com/logos/cleantech.png', 91, ARRAY['B Corp', 'Cradle to Cradle'], false, true),
('Ocean Conservation Group', 'Non-profit organization dedicated to marine conservation and ocean cleanup initiatives worldwide.', 'https://oceanconservation.example.com', 'https://example.com/logos/ocean.png', 94, ARRAY['B Corp', 'Fair Trade'], false, true),
('Green Building Corp', 'Construction company specializing in sustainable building practices and LEED-certified projects.', 'https://greenbuilding.example.com', 'https://example.com/logos/greenbuilding.png', 87, ARRAY['LEED', 'Energy Star', 'ISO 14001'], false, false);

-- Insert sample jobs
INSERT INTO jobs (company_id, title, description, requirements, benefits, salary_min, salary_max, currency, job_type, location, remote, industry, experience_level, sustainability_impact, carbon_footprint_reduction, featured) VALUES
(1, 'Senior Renewable Energy Engineer', 'We are seeking an experienced renewable energy engineer to lead our solar project development team. You will be responsible for designing and optimizing solar energy systems for large-scale commercial and residential installations.

Key Responsibilities:
• Design and engineer solar PV systems from concept to completion
• Conduct site assessments and feasibility studies
• Collaborate with project managers and installation teams
• Ensure compliance with local regulations and safety standards
• Optimize system performance and energy output', '• Bachelor''s degree in Electrical, Mechanical, or Environmental Engineering
• 5+ years of experience in renewable energy systems
• Professional Engineer (PE) license preferred
• Experience with AutoCAD, PVsyst, and other design software
• Strong understanding of electrical systems and grid integration
• Excellent problem-solving and communication skills', '• Competitive salary with performance bonuses
• Comprehensive health, dental, and vision insurance
• 401(k) with company matching
• Flexible work arrangements
• Professional development opportunities
• Stock options in a growing clean energy company', 85000, 120000, 'USD', 'full-time', 'San Francisco, CA', true, 'Renewable Energy', 'senior', 'Each solar installation designed by our team prevents approximately 15-20 tons of CO2 emissions annually, contributing directly to climate change mitigation.', 2500, true),

(2, 'Sustainability Consultant', 'Join our team of sustainability experts to help organizations reduce their environmental impact and achieve their climate goals. You will work with diverse clients across various industries to develop and implement comprehensive sustainability strategies.

Key Responsibilities:
• Conduct sustainability assessments and carbon footprint analyses
• Develop sustainability strategies and implementation roadmaps
• Assist clients with ESG reporting and compliance
• Lead stakeholder engagement and training sessions
• Stay current with sustainability trends and regulations', '• Master''s degree in Environmental Science, Sustainability, or related field
• 3+ years of consulting experience in sustainability
• Knowledge of GRI, SASB, and TCFD frameworks
• Experience with LCA software and carbon accounting tools
• Strong analytical and presentation skills
• Ability to travel up to 25%', '• Competitive salary and bonus structure
• Comprehensive benefits package
• Professional development budget
• Flexible PTO policy
• Opportunity to work with leading sustainable brands
• Collaborative and mission-driven work environment', 70000, 95000, 'USD', 'full-time', 'San Francisco, CA', false, 'Environmental Consulting', 'mid', 'Our consulting work helps clients reduce their carbon footprint by an average of 30% within the first year of engagement.', 1800, false),

(3, 'Environmental Data Scientist', 'We are looking for a talented data scientist to join our environmental analytics team. You will work on cutting-edge projects involving climate modeling, environmental monitoring, and sustainability metrics analysis.

Key Responsibilities:
• Develop machine learning models for environmental prediction
• Analyze large datasets from satellite imagery and IoT sensors
• Create data visualizations and dashboards for clients
• Collaborate with environmental scientists and engineers
• Present findings to technical and non-technical audiences', '• PhD or Master''s in Data Science, Statistics, or Environmental Science
• 2+ years of experience in data science or analytics
• Proficiency in Python, R, and SQL
• Experience with machine learning frameworks (TensorFlow, PyTorch)
• Knowledge of GIS and remote sensing data
• Strong statistical analysis skills', '• Competitive salary with equity participation
• Comprehensive health and wellness benefits
• Flexible remote work policy
• Conference attendance and learning budget
• Cutting-edge technology and tools
• Opportunity to make a real environmental impact', 90000, 130000, 'USD', 'contract', 'Remote', true, 'Green Technology', 'mid', 'Our data models help organizations optimize resource usage and reduce waste, leading to significant environmental improvements.', 1200, false),

(4, 'Wind Turbine Technician', 'Join our field operations team as a wind turbine technician. You will be responsible for the maintenance, repair, and optimization of wind turbines at our wind farm locations across the country.

Key Responsibilities:
• Perform routine maintenance on wind turbines
• Diagnose and repair mechanical and electrical issues
• Conduct safety inspections and equipment testing
• Document maintenance activities and equipment status
• Work at heights and in various weather conditions', '• High school diploma or equivalent
• Technical certification in wind energy or related field
• 1+ years of experience in wind turbine maintenance
• Ability to work at heights (up to 300 feet)
• Strong mechanical and electrical troubleshooting skills
• Valid driver''s license and clean driving record', '• Competitive hourly wage with overtime opportunities
• Comprehensive health and safety benefits
• Company vehicle and travel allowances
• Extensive safety training and certification
• Career advancement opportunities
• Work in the growing renewable energy sector', 55000, 75000, 'USD', 'full-time', 'Austin, TX', false, 'Renewable Energy', 'entry', 'Maintaining optimal turbine performance ensures maximum clean energy generation and reduces reliance on fossil fuels.', 3200, false),

(5, 'Organic Farm Manager', 'Lead our sustainable farming operations and help us expand our organic produce production. You will oversee all aspects of farm management while implementing regenerative agriculture practices.

Key Responsibilities:
• Manage day-to-day farm operations and staff
• Implement organic and regenerative farming practices
• Monitor crop health and soil conditions
• Coordinate harvest and distribution activities
• Maintain organic certification compliance', '• Bachelor''s degree in Agriculture, Agronomy, or related field
• 5+ years of experience in organic farming
• Knowledge of permaculture and regenerative practices
• Experience with farm management software
• Strong leadership and team management skills
• Physical ability to work outdoors in various conditions', '• Competitive salary with performance incentives
• Health insurance and retirement benefits
• Housing allowance or on-farm housing option
• Profit-sharing opportunities
• Professional development in sustainable agriculture
• Work directly with nature and sustainable food systems', 60000, 80000, 'USD', 'full-time', 'Portland, OR', false, 'Sustainable Agriculture', 'senior', 'Our regenerative farming practices sequester carbon in soil and promote biodiversity while producing healthy food.', 800, false),

(6, 'Circular Economy Specialist', 'Help organizations transition to circular business models and reduce waste through innovative solutions. You will work on projects involving waste reduction, material recovery, and sustainable product design.

Key Responsibilities:
• Assess current waste streams and identify circular opportunities
• Develop circular economy strategies and business models
• Design waste reduction and material recovery programs
• Collaborate with product development teams on sustainable design
• Track and report on circular economy metrics', '• Master''s degree in Environmental Engineering, Industrial Ecology, or related field
• 3+ years of experience in waste management or circular economy
• Knowledge of life cycle assessment and material flow analysis
• Experience with sustainable product design principles
• Strong project management and analytical skills
• Passion for sustainability and innovation', '• Competitive salary and equity options
• Comprehensive benefits package
• Flexible work arrangements
• Innovation time for personal projects
• Conference and training opportunities
• Work with cutting-edge sustainability technologies', 75000, 100000, 'USD', 'full-time', 'Remote', true, 'Waste Management', 'mid', 'Our circular economy solutions help clients reduce waste by 50-70% and create new revenue streams from recovered materials.', 1500, true),

(7, 'Marine Conservation Biologist', 'Join our research team to study and protect marine ecosystems. You will conduct field research, analyze data, and develop conservation strategies for threatened marine species and habitats.

Key Responsibilities:
• Design and conduct marine research studies
• Collect and analyze biological and environmental data
• Prepare scientific reports and publications
• Collaborate with international conservation organizations
• Engage with local communities on conservation initiatives', '• PhD in Marine Biology, Oceanography, or related field
• 2+ years of postdoctoral research experience
• Experience with underwater research techniques
• Strong statistical analysis and modeling skills
• Excellent scientific writing and communication skills
• Ability to work in remote field locations', '• Competitive research salary
• Comprehensive health and travel insurance
• Research funding and equipment support
• Conference presentation opportunities
• International collaboration opportunities
• Contribute to critical ocean conservation efforts', 65000, 85000, 'USD', 'full-time', 'Remote', true, 'Environmental Consulting', 'senior', 'Our research directly informs marine protected area designation and species conservation strategies worldwide.', 500, false),

(8, 'Green Building Project Manager', 'Lead sustainable construction projects from planning through completion. You will ensure projects meet LEED certification requirements while managing timelines, budgets, and stakeholder relationships.

Key Responsibilities:
• Manage green building projects from inception to completion
• Coordinate with architects, engineers, and contractors
• Ensure LEED certification requirements are met
• Monitor project budgets and timelines
• Conduct site inspections and quality control', '• Bachelor''s degree in Construction Management, Engineering, or Architecture
• 5+ years of project management experience in construction
• LEED AP certification required
• PMP certification preferred
• Strong knowledge of sustainable building practices
• Excellent communication and leadership skills', '• Competitive salary with project bonuses
• Comprehensive benefits package
• Company vehicle and travel allowances
• Professional development and certification support
• Opportunity to work on award-winning green buildings
• Career growth in the expanding green building market', 80000, 110000, 'USD', 'full-time', 'Seattle, WA', false, 'Green Construction', 'senior', 'LEED-certified buildings use 25% less energy and water than conventional buildings, significantly reducing environmental impact.', 2000, false),

(1, 'Solar Installation Specialist', 'Join our installation team to bring clean energy to homes and businesses. You will install and maintain solar panel systems while ensuring the highest quality and safety standards.

Key Responsibilities:
• Install residential and commercial solar panel systems
• Perform electrical connections and system commissioning
• Conduct system maintenance and troubleshooting
• Ensure compliance with safety protocols and regulations
• Provide customer education on system operation', '• High school diploma or equivalent
• Solar installation certification (NABCEP preferred)
• 2+ years of electrical or roofing experience
• Ability to work at heights and lift 50+ pounds
• Valid driver''s license and clean driving record
• Strong attention to detail and safety consciousness', '• Competitive hourly wage with performance bonuses
• Health, dental, and vision insurance
• Paid training and certification programs
• Company vehicle and tools provided
• Career advancement opportunities
• Be part of the clean energy revolution', 45000, 65000, 'USD', 'full-time', 'Phoenix, AZ', false, 'Renewable Energy', 'entry', 'Each solar installation reduces household carbon emissions by 3-4 tons annually while providing clean energy independence.', 1800, false),

(3, 'Climate Data Analyst', 'Analyze climate data to support environmental decision-making and policy development. You will work with large datasets to identify trends and develop predictive models for climate impacts.

Key Responsibilities:
• Process and analyze climate and environmental datasets
• Develop statistical models and data visualizations
• Support climate risk assessments and adaptation planning
• Collaborate with researchers and policy makers
• Present findings to diverse audiences', '• Master''s degree in Atmospheric Science, Statistics, or related field
• 2+ years of experience in climate data analysis
• Proficiency in R, Python, and statistical software
• Experience with climate models and datasets
• Strong analytical and visualization skills
• Knowledge of climate science and meteorology', '• Competitive salary with annual increases
• Comprehensive benefits and retirement plan
• Flexible remote work options
• Professional development opportunities
• Access to cutting-edge climate data and tools
• Contribute to climate adaptation and resilience', 70000, 95000, 'USD', 'part-time', 'Remote', true, 'Green Technology', 'mid', 'Our climate analysis supports adaptation strategies that help communities prepare for and respond to climate change impacts.', 600, false),

(6, 'Waste Reduction Coordinator', 'Develop and implement waste reduction programs for corporate clients. You will help organizations minimize waste, increase recycling, and transition to more sustainable practices.

Key Responsibilities:
• Conduct waste audits and assessments
• Develop customized waste reduction strategies
• Implement recycling and composting programs
• Train staff on waste reduction practices
• Track and report on waste diversion metrics', '• Bachelor''s degree in Environmental Science or related field
• 2+ years of experience in waste management
• Knowledge of waste reduction and recycling best practices
• Strong project management and communication skills
• Ability to work independently and manage multiple clients
• Passion for environmental sustainability', '• Competitive salary with performance incentives
• Health and wellness benefits
• Flexible work schedule
• Professional development opportunities
• Company car or travel allowance
• Make a direct impact on waste reduction', 55000, 70000, 'USD', 'full-time', 'Denver, CO', false, 'Waste Management', 'entry', 'Our waste reduction programs help clients divert 80%+ of waste from landfills while reducing disposal costs.', 1000, false);
