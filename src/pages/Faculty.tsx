import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Mail, 
  Linkedin, 
  GraduationCap, 
  Award, 
  Users, 
  BookOpen,
  Star,
  Clock,
  Globe,
  Heart
} from 'lucide-react';
import PageHero from '@/components/common/PageHero';
import StatsGrid from '@/components/common/StatsGrid';
import teacher1 from '@/assets/teacher-1.jpg';
import teacher2 from '@/assets/teacher-2.jpg';
import teacher3 from '@/assets/teacher-3.jpg';
import studentsGroup from '@/assets/students-group.jpg';

const Faculty = () => {
  const featuredTeachers = [
    {
      name: 'Dr. Sarah Wilson',
      title: 'Head of Mathematics Department',
      subject: 'Advanced Mathematics & Statistics',
      image: teacher1,
      experience: '12 years',
      education: 'PhD in Mathematics, Harvard University',
      achievements: ['Teacher of the Year 2023', 'Published Author', 'Math Olympiad Coach'],
      specialties: ['Calculus', 'Statistics', 'Linear Algebra'],
      philosophy: 'I believe every student can excel in mathematics with the right guidance and encouragement.',
      email: 'sarah.wilson@eduven.edu',
      rating: 4.9,
    },
    {
      name: 'Prof. James Rodriguez',
      title: 'Director of Arts & Literature',
      subject: 'English Literature & Creative Writing',
      image: teacher2,
      experience: '15 years',
      education: 'MA in English Literature, Oxford University',
      achievements: ['Best Creative Writing Mentor', 'Published Poet', 'Literary Award Winner'],
      specialties: ['Creative Writing', 'Poetry', 'Literary Analysis'],
      philosophy: 'Literature opens minds and writing gives voice to our deepest thoughts and dreams.',
      email: 'james.rodriguez@eduven.edu',
      rating: 4.8,
    },
    {
      name: 'Dr. Emily Chen',
      title: 'Computer Science Department Head',
      subject: 'Programming & AI',
      image: teacher3,
      experience: '10 years',
      education: 'PhD in Computer Science, MIT',
      achievements: ['Tech Innovation Award', 'AI Research Pioneer', 'Coding Competition Judge'],
      specialties: ['Python', 'Machine Learning', 'Web Development'],
      philosophy: 'Technology is a tool for creativity and problem-solving that can change the world.',
      email: 'emily.chen@eduven.edu',
      rating: 4.9,
    },
  ];

  const allFaculty = [
    { name: 'Dr. Michael Brown', subject: 'Physics & Engineering', experience: '8 years', rating: 4.7 },
    { name: 'Ms. Lisa Park', subject: 'Biology & Environmental Science', experience: '6 years', rating: 4.8 },
    { name: 'Prof. David Kim', subject: 'History & Social Studies', experience: '14 years', rating: 4.6 },
    { name: 'Dr. Anna Martinez', subject: 'Chemistry & Lab Sciences', experience: '11 years', rating: 4.9 },
    { name: 'Mr. Robert Johnson', subject: 'Physical Education & Sports', experience: '9 years', rating: 4.7 },
    { name: 'Ms. Jennifer Lee', subject: 'Art & Design', experience: '7 years', rating: 4.8 },
    { name: 'Dr. Thomas Anderson', subject: 'Music & Performing Arts', experience: '13 years', rating: 4.6 },
    { name: 'Ms. Maria Garcia', subject: 'Spanish & Foreign Languages', experience: '5 years', rating: 4.9 },
  ];

  const stats = [
    { icon: Users, number: '50+', label: 'Expert Teachers', color: 'text-primary' },
    { icon: GraduationCap, number: '85%', label: 'PhD/Masters', color: 'text-secondary' },
    { icon: Award, number: '25+', label: 'Teaching Awards', color: 'text-accent' },
    { icon: Clock, number: '12+', label: 'Avg Experience', color: 'text-primary' },
  ];

  const values = [
    {
      icon: Heart,
      title: 'Passion for Teaching',
      description: 'Our teachers are genuinely passionate about education and student success.',
    },
    {
      icon: Star,
      title: 'Excellence in Education',
      description: 'Committed to maintaining the highest standards of academic excellence.',
    },
    {
      icon: Globe,
      title: 'Global Perspective',
      description: 'Bringing diverse, international perspectives to the classroom.',
    },
    {
      icon: BookOpen,
      title: 'Continuous Learning',
      description: 'Always updating skills and knowledge to provide the best education.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <PageHero
        title="Our Faculty"
        subtitle="Meet Our Educators"
        description="Dedicated, qualified, and passionate educators who inspire learning, foster creativity, and guide students toward academic excellence and personal growth."
        backgroundImage={studentsGroup}
        ctaText="Join Our Team"
      />

      {/* Featured Faculty */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">Featured Faculty</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Meet some of our outstanding educators who bring expertise, passion, and innovation to the classroom.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {featuredTeachers.map((teacher, index) => (
              <Card 
                key={index} 
                className="card-hover border-0 shadow-medium overflow-hidden slide-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative">
                  <img 
                    src={teacher.image} 
                    alt={teacher.name}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-card rounded-full px-3 py-1 shadow-medium">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-secondary fill-current" />
                      <span className="text-sm font-medium">{teacher.rating}</span>
                    </div>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-1">{teacher.name}</h3>
                      <p className="text-primary font-medium mb-2">{teacher.title}</p>
                      <p className="text-muted-foreground text-sm">{teacher.subject}</p>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <p><span className="font-medium">Experience:</span> {teacher.experience}</p>
                      <p><span className="font-medium">Education:</span> {teacher.education}</p>
                    </div>

                    <div>
                      <p className="font-medium text-sm mb-2">Specialties:</p>
                      <div className="flex flex-wrap gap-1">
                        {teacher.specialties.map((specialty, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <p className="font-medium text-sm mb-2">Achievements:</p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        {teacher.achievements.map((achievement, i) => (
                          <li key={i}>• {achievement}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-muted/50 p-3 rounded-lg">
                      <p className="text-xs text-muted-foreground italic">
                        "{teacher.philosophy}"
                      </p>
                    </div>

                    <div className="flex space-x-3 pt-2">
                      <Button size="sm" variant="outline" className="p-2">
                        <Mail className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline" className="p-2">
                        <Linkedin className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="hero" className="flex-1 text-sm">
                        View Profile
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsGrid 
        stats={stats}
        title="Faculty Excellence"
        description="Numbers that reflect the quality and dedication of our teaching staff."
      />

      {/* All Faculty Grid */}
      <section className="section-padding bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">All Faculty Members</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Our complete team of dedicated educators across all subjects and grade levels.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {allFaculty.map((faculty, index) => (
              <Card 
                key={index} 
                className="card-hover border-0 shadow-soft text-center slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                    <span className="text-primary font-bold text-lg">
                      {faculty.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{faculty.name}</h3>
                  <p className="text-primary text-sm font-medium mb-2">{faculty.subject}</p>
                  <p className="text-muted-foreground text-xs mb-3">{faculty.experience} Experience</p>
                  <div className="flex items-center justify-center space-x-1 mb-3">
                    <Star className="w-4 h-4 text-secondary fill-current" />
                    <span className="text-sm font-medium">{faculty.rating}</span>
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    View Profile
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Values */}
      <section className="section-padding bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">What Makes Our Faculty Special</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The qualities and values that define our exceptional teaching community.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card 
                key={index} 
                className="card-hover bg-card border-0 shadow-medium text-center slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-8">
                  <value.icon className="w-16 h-16 mx-auto mb-4 text-primary" />
                  <h3 className="text-xl font-bold mb-4">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Join Our Team CTA */}
      <section className="section-padding bg-gradient-to-br from-primary to-primary/90">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8 fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold text-primary-foreground">
              Join Our
              <span className="text-secondary block">Teaching Excellence Team</span>
            </h2>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Are you passionate about education? We're always looking for dedicated educators to join our award-winning faculty.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button className="bg-secondary text-primary hover:bg-secondary/90 px-8 py-4 text-lg font-semibold rounded-full shadow-large">
                View Open Positions
              </Button>
              <Button className="bg-transparent border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-4 text-lg font-semibold rounded-full">
                Faculty Handbook
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Faculty;