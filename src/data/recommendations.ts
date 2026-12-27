export type RecommendationRelation = 'teammate' | 'managed';

export type Recommendation = {
  name: string;
  title: string;
  relation: RecommendationRelation;
  quote: string;
};

export const recommendations: readonly Recommendation[] = [
  {
    name: 'Miha Peroša',
    title: 'Senior Backend and AI Engineer',
    relation: 'teammate',
    quote:
      "Krzysztof is the kind of developer you can trust to get things done right. He writes clean, maintainable code whether it's frontend or backend and has a sharp eye for spotting potential issues early. What stands out is how he balances technical skill with teamwork: great at explaining ideas, open to feedback, and always focused on delivering real value. A reliable engineer who makes the team stronger.",
  },
  {
    name: 'Marinka Krel',
    title: 'Lead UX/UI Designer',
    relation: 'teammate',
    quote:
      "Krzysztof is an excellent developer who consistently delivers thoughtful, high-quality work. What made working with him truly great was his collaborative spirit and fantastic sense of humour - he brought such positive energy and occasionally his cat to our meetings, that it made everyone's day better. He's always ready to jump in and help teammates, and his communication skills make complex problems feel manageable. Any team would be lucky to have someone with his technical skills and genuinely uplifting personality.",
  },
  {
    name: 'Nirmit Sabharwal',
    title: 'Backend Engineer',
    relation: 'teammate',
    quote:
      'I had the pleasure of working with Krzysztof, an exceptionally talented full-stack developer with a remarkable ability to pick up new technologies and start delivering value within weeks. His strong capabilities in both frontend and backend development allow him to approach problems with a well-rounded perspective. Krzysztof consistently delivers thoughtful, robust solutions and often uncovers edge cases that others might miss. He communicates his ideas clearly and offers feedback that is both actionable and constructive, helping to keep projects moving efficiently. His professionalism, technical insight, and collaborative spirit make him a tremendous asset to any team.',
  },
  {
    name: 'Kacper Tokarczyk',
    title: 'CTO and Co-Founder',
    relation: 'teammate',
    quote:
      "I highly recommend Krzysztof for his outstanding technical skills and professionalism. As a fullstack blockchain developer on our project, he consistently delivered high-quality solutions, demonstrated strong expertise in both backend and frontend, and was always proactive in solving complex challenges. He's a valuable asset to any tech team.",
  },
  {
    name: 'Michal Stas',
    title: 'Senior Software Engineer, Java, Spring, AWS',
    relation: 'teammate',
    quote:
      'Krzysztof is an excellent developer and a team member. We worked together at Capgemini. We developed new functionalities and supported an application in the German language. Krzysztof has motivation to act and a huge will to learn new things. Krzysztof brings new ideas and a good atmosphere to the team. I have great memories of the period of cooperation with Krzysztof.',
  },
  {
    name: 'Kyle Kemp',
    title: 'Principal Software Engineer',
    relation: 'managed',
    quote:
      'Krzysztof is an incredibly talented developer, capable of picking up tech and developing with it within weeks. Having worked with him on a few different projects, I saw that he was successful in teams of all sizes, across a few different tech stacks. He has a great eye for detail, and won\'t hesitate to speak up if he has questions or concerns about the work he\'s doing. Krzysztof was one of the highlights of my time at Riveted Games and I highly recommend him and his excellent work ethic!',
  },
  {
    name: 'Ayoub Agoumi',
    title: 'Senior Frontend Engineer',
    relation: 'teammate',
    quote:
      "Krzysztof was one of the best developers I've had the pleasure of working with during my career. From taking the lead on building new products from the ground up to refining and optimizing existing systems with exceptional attention to detail, he consistently delivered both technical excellence and thoughtful collaboration. His ability to break down complex problems, mentor teammates, and produce high-quality solutions under pressure made a lasting impact on the C4T team and projects. I'd gladly work with him again in a heartbeat - any team would be fortunate to have him on board.",
  },
  {
    name: 'Achraf Eddaqqaq',
    title: 'Frontend Engineer',
    relation: 'teammate',
    quote:
      'Working with Krzysztof at C4T was honestly one of the best parts of my early career journey. This was my first real professional experience, and I got incredibly lucky to have him as a team leader. Krzysztof has this amazing way of being a leader without ever making you feel like you\'re being "managed." He\'d guide me through new challenges and help me discover things I didn\'t even know I was capable of. The guy has serious patience - he\'d explain concepts, encourage me to try different approaches, and celebrate the small wins along the way. He always made me feel comfortable asking questions and exploring new ideas, which was exactly what I needed as someone just starting out. What I loved most about working with Krzysztof is that he\'s just genuinely a good person. We\'d share stories and laugh about random stuff. He made work feel less like work, you know? Having someone who\'s both an excellent leader and a real friend made all the difference in how I experienced those early days. Krzysztof creates the kind of environment where people actually want to do their best work. He\'s supportive, funny, smart, and just makes everything better. Any team would be lucky to have someone like him.',
  },
];
