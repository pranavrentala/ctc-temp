// import { Card } from '@/components/ui/card';
// import { Users, Heart, Target, Sparkles } from 'lucide-react';

// const values = [
//   {
//     icon: Heart,
//     title: 'Unity & Belonging',
//     description: 'We create a warm, inclusive space where every member feels valued and at home.',
//   },
//   {
//     icon: Target,
//     title: 'Cultural Heritage',
//     description: 'Preserving and celebrating our rich Telugu traditions, language, and customs.',
//   },
//   {
//     icon: Users,
//     title: 'Community Support',
//     description: 'Supporting each other through academic, personal, and professional journeys.',
//   },
//   {
//     icon: Sparkles,
//     title: 'Growth & Excellence',
//     description: 'Encouraging personal development and celebrating achievements together.',
//   },
// ];

// const timeline = [
//   {
//     year: '2015',
//     title: 'Foundation',
//     description: 'CUJ Telugu Community was established by a small group of passionate students.',
//   },
//   {
//     year: '2017',
//     title: 'First Sankranti',
//     description: 'Organized our first major cultural event, bringing together 50+ members.',
//   },
//   {
//     year: '2019',
//     title: 'Alumni Network',
//     description: 'Launched the alumni network to maintain lifelong connections.',
//   },
//   {
//     year: '2021',
//     title: 'Digital Platform',
//     description: 'Introduced online portal for better communication and engagement.',
//   },
//   {
//     year: '2024',
//     title: 'Growing Strong',
//     description: 'Now a vibrant community of 500+ alumni, 150+ students, and 25+ professors.',
//   },
// ];

// export default function About() {
//   return (
//     <div className="py-12 px-4">
//       <div className="container mx-auto max-w-6xl">
//         {/* Hero Section */}
//         <div className="text-center mb-16 animate-slide-up">
//           <h1 className="text-4xl md:text-5xl font-bold mb-6">About Our Community</h1>
//           <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
//             The Telugu Community at Central University of Jharkhand is more than just an
//             organization—it's a family that brings together students, alumni, and professors through
//             shared culture, values, and aspirations.
//           </p>
//         </div>

//         {/* Mission Statement */}
//         <Card className="p-8 md:p-12 mb-16 bg-gradient-to-br from-primary/5 via-secondary/5 to-peach/5 animate-fade-in">
//           <h2 className="text-3xl font-bold mb-4 text-center">Our Mission</h2>
//           <p className="text-lg text-muted-foreground leading-relaxed text-center max-w-3xl mx-auto">
//             We strive to create a supportive space where trust, respect, and togetherness thrive.
//             Through cultural celebrations, meaningful interactions, and mutual encouragement, we
//             build strong bonds that make everyone feel at home. Whether you're seeking connection,
//             culture, or community, we welcome you with warmth and belonging.
//           </p>
//         </Card>

//         {/* Core Values */}
//         <div className="mb-16">
//           <h2 className="text-3xl font-bold mb-8 text-center">Our Core Values</h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {values.map((value, index) => (
//               <Card
//                 key={value.title}
//                 className="p-6 hover-lift animate-scale-in"
//                 style={{ animationDelay: `${index * 0.1}s` }}
//               >
//                 <div className="flex items-start space-x-4">
//                   <div className="p-3 rounded-2xl bg-primary/10">
//                     <value.icon className="h-6 w-6 text-primary" />
//                   </div>
//                   <div>
//                     <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
//                     <p className="text-muted-foreground">{value.description}</p>
//                   </div>
//                 </div>
//               </Card>
//             ))}
//           </div>
//         </div>

//         {/* Timeline */}
//         <div className="mb-16">
//           <h2 className="text-3xl font-bold mb-8 text-center">Our Journey</h2>
//           <div className="relative">
//             {/* Timeline Line */}
//             <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-peach"></div>

//             <div className="space-y-8">
//               {timeline.map((item, index) => (
//                 <div
//                   key={item.year}
//                   className={`relative flex items-center ${
//                     index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
//                   } animate-fade-in`}
//                   style={{ animationDelay: `${index * 0.15}s` }}
//                 >
//                   {/* Content */}
//                   <Card className={`p-6 w-full md:w-5/12 hover-lift ${index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}>
//                     <div className="flex items-center space-x-3 mb-2">
//                       <span className="text-2xl font-bold gradient-text">{item.year}</span>
//                     </div>
//                     <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
//                     <p className="text-muted-foreground">{item.description}</p>
//                   </Card>

//                   {/* Dot */}
//                   <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-4 w-4 rounded-full bg-primary border-4 border-background"></div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Community Stats */}
//         <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/5 via-secondary/5 to-peach/5 animate-fade-in">
//           <h2 className="text-3xl font-bold mb-8 text-center">Community Impact</h2>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//             <div className="text-center">
//               <div className="text-4xl font-bold gradient-text mb-2">500+</div>
//               <p className="text-muted-foreground">Alumni Members</p>
//             </div>
//             <div className="text-center">
//               <div className="text-4xl font-bold gradient-text mb-2">150+</div>
//               <p className="text-muted-foreground">Active Students</p>
//             </div>
//             <div className="text-center">
//               <div className="text-4xl font-bold gradient-text mb-2">25+</div>
//               <p className="text-muted-foreground">Faculty Members</p>
//             </div>
//             <div className="text-center">
//               <div className="text-4xl font-bold gradient-text mb-2">50+</div>
//               <p className="text-muted-foreground">Events Annually</p>
//             </div>
//           </div>
//         </Card>

//         {/* Join Us */}
//         <div className="text-center mt-16 animate-slide-up">
//           <h2 className="text-3xl font-bold mb-4">Join Our Family</h2>
//           <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
//             Whether you're a student, alumni, or faculty member, we welcome you to be part of our
//             vibrant community. Together, we celebrate, support, and grow.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

import { Layout } from '@/components/layout/Layout';
import { Card } from '@/components/ui/card';
import { Users, Heart, Target, Sparkles } from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Unity & Belonging',
    description: 'We create a warm, inclusive space where every member feels valued and at home.',
  },
  {
    icon: Target,
    title: 'Cultural Heritage',
    description: 'Preserving and celebrating our rich Telugu traditions, language, and customs.',
  },
  {
    icon: Users,
    title: 'Community Support',
    description: 'Supporting each other through academic, personal, and professional journeys.',
  },
  {
    icon: Sparkles,
    title: 'Growth & Excellence',
    description: 'Encouraging personal development and celebrating achievements together.',
  },
];

const timeline = [
  {
    year: '2015',
    title: 'Foundation',
    description: 'CUJ Telugu Community was established by a small group of passionate students.',
  },
  {
    year: '2017',
    title: 'First Sankranti',
    description: 'Organized our first major cultural event, bringing together 50+ members.',
  },
  {
    year: '2019',
    title: 'Alumni Network',
    description: 'Launched the alumni network to maintain lifelong connections.',
  },
  {
    year: '2021',
    title: 'Digital Platform',
    description: 'Introduced online portal for better communication and engagement.',
  },
  {
    year: '2024',
    title: 'Growing Strong',
    description: 'Now a vibrant community of 500+ alumni, 150+ students, and 25+ professors.',
  },
];

export default function About() {
  return (
    <Layout>
    <div className="py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-slide-up">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Our Community</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            The Telugu Community at Central University of Jharkhand is more than just an
            organization—it's a family that brings together students, alumni, and professors through
            shared culture, values, and aspirations.
          </p>
        </div>

        {/* Mission Statement */}
        <Card className="p-8 md:p-12 mb-16 bg-gradient-to-br from-primary/5 via-secondary/5 to-peach/5 animate-fade-in">
          <h2 className="text-3xl font-bold mb-4 text-center">Our Mission</h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-center max-w-3xl mx-auto">
            We strive to create a supportive space where trust, respect, and togetherness thrive.
            Through cultural celebrations, meaningful interactions, and mutual encouragement, we
            build strong bonds that make everyone feel at home. Whether you're seeking connection,
            culture, or community, we welcome you with warmth and belonging.
          </p>
        </Card>

        {/* Core Values */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => (
              <Card
                key={value.title}
                className="p-6 hover-lift animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start space-x-4">
                  <div className="p-3 rounded-2xl bg-primary/10">
                    <value.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">Our Journey</h2>
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-peach"></div>

            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div
                  key={item.year}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } animate-fade-in`}
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  {/* Content */}
                  <Card className={`p-6 w-full md:w-5/12 hover-lift ${index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'}`}>
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-2xl font-bold gradient-text">{item.year}</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </Card>

                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-4 w-4 rounded-full bg-primary border-4 border-background"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Community Stats */}
        {/* <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/5 via-secondary/5 to-peach/5 animate-fade-in">
          <h2 className="text-3xl font-bold mb-8 text-center">Community Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">500+</div>
              <p className="text-muted-foreground">Alumni Members</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">150+</div>
              <p className="text-muted-foreground">Active Students</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">25+</div>
              <p className="text-muted-foreground">Faculty Members</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold gradient-text mb-2">50+</div>
              <p className="text-muted-foreground">Events Annually</p>
            </div>
          </div>
        </Card> */}

        {/* Join Us */}
        <div className="text-center mt-16 animate-slide-up">
          <h2 className="text-3xl font-bold mb-4">Join Our Family</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Whether you're a student, alumni, or faculty member, we welcome you to be part of our
            vibrant community. Together, we celebrate, support, and grow.
          </p>
        </div>
      </div>
    </div>
    </Layout>
  );
}
