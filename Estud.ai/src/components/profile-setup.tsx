import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { Progress } from './ui/progress';
import { useMobile } from './ui/use-mobile';
import { Camera, Upload, User, BookOpen, MapPin, Sparkles, ArrowRight, Check } from 'lucide-react';

interface ProfileSetupData {
  name: string;
  username: string;
  bio: string;
  course: string;
  semester: string;
  university: string;
  location: string;
  interests: string[];
  avatar: string;
}

interface ProfileSetupProps {
  onComplete: (profileData: ProfileSetupData) => void;
  onSkip: () => void;
}

export function ProfileSetup({ onComplete, onSkip }: ProfileSetupProps) {
  const isMobile = useMobile();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;
  
  const [profileData, setProfileData] = useState<ProfileSetupData>({
    name: '',
    username: '',
    bio: '',
    course: '',
    semester: '',
    university: '',
    location: '',
    interests: [],
    avatar: ''
  });

  const progress = (currentStep / totalSteps) * 100;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(profileData);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return profileData.name.trim() && profileData.username.trim();
      case 2:
        return profileData.course.trim() && profileData.semester;
      case 3:
        return profileData.bio.trim();
      case 4:
        return profileData.interests.length > 0;
      default:
        return false;
    }
  };

  const addInterest = (interest: string) => {
    if (interest && !profileData.interests.includes(interest)) {
      setProfileData({
        ...profileData,
        interests: [...profileData.interests, interest]
      });
    }
  };

  const removeInterest = (interest: string) => {
    setProfileData({
      ...profileData,
      interests: profileData.interests.filter(i => i !== interest)
    });
  };

  const suggestedInterests = [
    'JavaScript', 'Python', 'React', 'Node.js', 'Machine Learning',
    'Data Science', 'UI/UX Design', 'Mobile Development', 'DevOps',
    'Cybersecurity', 'Blockchain', 'Game Development', 'AI', 'Web Development'
  ];

  return (
    <div className={`${isMobile ? 'min-h-screen bg-background' : 'min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4'}`}>
      <div className={`${isMobile ? 'w-full' : 'max-w-2xl w-full'}`}>
        {/* Header */}
        <div className={`text-center mb-6 ${isMobile ? 'px-4 py-6' : ''}`}>
          <div className="flex items-center justify-center mb-4">
            <div className="p-3 bg-primary rounded-full">
              <Sparkles className="h-8 w-8 text-primary-foreground" />
            </div>
          </div>
          <h1 className={`${isMobile ? 'text-2xl' : 'text-3xl'} font-bold mb-2`}>
            Complete seu Perfil
          </h1>
          <p className="text-muted-foreground">
            Vamos personalizar sua experiência no Estud.AI
          </p>
          
          {/* Progress */}
          <div className="mt-6">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>Etapa {currentStep} de {totalSteps}</span>
              <span>{Math.round(progress)}% completo</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </div>

        {/* Content Card */}
        <Card className={`${isMobile ? 'border-0 shadow-none' : 'shadow-lg'}`}>
          <CardContent className={`${isMobile ? 'p-4' : 'p-8'}`}>
            {/* Step 1: Basic Info */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="text-center">
                  <User className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <h2 className="text-xl font-semibold mb-2">Informações Básicas</h2>
                  <p className="text-muted-foreground">Como você gostaria de ser conhecido?</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome Completo</Label>
                    <Input
                      id="name"
                      placeholder="Digite seu nome completo"
                      value={profileData.name}
                      onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="username">Nome de Usuário</Label>
                    <Input
                      id="username"
                      placeholder="@seu_usuario"
                      value={profileData.username}
                      onChange={(e) => setProfileData({ ...profileData, username: e.target.value })}
                    />
                    <p className="text-xs text-muted-foreground">
                      Este será seu identificador único na plataforma
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Localização</Label>
                    <Input
                      id="location"
                      placeholder="Cidade, Estado"
                      value={profileData.location}
                      onChange={(e) => setProfileData({ ...profileData, location: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Academic Info */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="text-center">
                  <BookOpen className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <h2 className="text-xl font-semibold mb-2">Informações Acadêmicas</h2>
                  <p className="text-muted-foreground">Conte-nos sobre seus estudos</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="course">Curso</Label>
                    <Input
                      id="course"
                      placeholder="Ex: Ciência da Computação"
                      value={profileData.course}
                      onChange={(e) => setProfileData({ ...profileData, course: e.target.value })}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="semester">Semestre/Período</Label>
                    <Select 
                      value={profileData.semester} 
                      onValueChange={(value) => setProfileData({ ...profileData, semester: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione seu semestre" />
                      </SelectTrigger>
                      <SelectContent>
                        {[1,2,3,4,5,6,7,8,9,10].map((sem) => (
                          <SelectItem key={sem} value={`${sem}º semestre`}>
                            {sem}º semestre
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="university">Universidade/Instituição</Label>
                    <Input
                      id="university"
                      placeholder="Nome da sua instituição"
                      value={profileData.university}
                      onChange={(e) => setProfileData({ ...profileData, university: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Bio */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="text-center">
                  <User className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <h2 className="text-xl font-semibold mb-2">Sobre Você</h2>
                  <p className="text-muted-foreground">Conte um pouco sobre você e seus objetivos</p>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="bio">Biografia</Label>
                    <Textarea
                      id="bio"
                      placeholder="Fale sobre você, seus interesses acadêmicos, objetivos profissionais ou qualquer coisa que queira compartilhar..."
                      value={profileData.bio}
                      onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })}
                      rows={4}
                      className="resize-none"
                    />
                    <p className="text-xs text-muted-foreground">
                      {profileData.bio.length}/500 caracteres
                    </p>
                  </div>

                  <div className="bg-muted/50 p-4 rounded-lg">
                    <h4 className="font-medium mb-2">💡 Dicas para uma boa biografia:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Mencione suas áreas de interesse</li>
                      <li>• Compartilhe seus objetivos acadêmicos</li>
                      <li>• Inclua hobbies ou projetos pessoais</li>
                      <li>• Seja autêntico e único!</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Interests */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="text-center">
                  <Sparkles className="h-12 w-12 mx-auto mb-4 text-primary" />
                  <h2 className="text-xl font-semibold mb-2">Seus Interesses</h2>
                  <p className="text-muted-foreground">Selecione temas que te interessam para personalizar sua experiência</p>
                </div>

                <div className="space-y-4">
                  {/* Selected Interests */}
                  {profileData.interests.length > 0 && (
                    <div>
                      <h4 className="font-medium mb-2">Interesses Selecionados:</h4>
                      <div className="flex flex-wrap gap-2">
                        {profileData.interests.map((interest) => (
                          <Badge
                            key={interest}
                            variant="default"
                            className="cursor-pointer"
                            onClick={() => removeInterest(interest)}
                          >
                            {interest} ×
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Suggested Interests */}
                  <div>
                    <h4 className="font-medium mb-2">Sugestões:</h4>
                    <div className="flex flex-wrap gap-2">
                      {suggestedInterests
                        .filter(interest => !profileData.interests.includes(interest))
                        .map((interest) => (
                          <Badge
                            key={interest}
                            variant="outline"
                            className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                            onClick={() => addInterest(interest)}
                          >
                            + {interest}
                          </Badge>
                        ))}
                    </div>
                  </div>

                  {/* Custom Interest */}
                  <div className="space-y-2">
                    <Label htmlFor="customInterest">Adicionar interesse personalizado:</Label>
                    <div className="flex gap-2">
                      <Input
                        id="customInterest"
                        placeholder="Digite um interesse"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            const target = e.target as HTMLInputElement;
                            addInterest(target.value);
                            target.value = '';
                          }
                        }}
                      />
                      <Button
                        variant="outline"
                        onClick={() => {
                          const input = document.getElementById('customInterest') as HTMLInputElement;
                          addInterest(input.value);
                          input.value = '';
                        }}
                      >
                        Adicionar
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t">
              <div className="flex gap-2">
                {currentStep > 1 && (
                  <Button variant="outline" onClick={handleBack}>
                    Voltar
                  </Button>
                )}
                <Button variant="ghost" onClick={onSkip} className="text-muted-foreground">
                  Pular por agora
                </Button>
              </div>

              <Button
                onClick={handleNext}
                disabled={!canProceed()}
                className="flex items-center gap-2"
              >
                {currentStep === totalSteps ? (
                  <>
                    <Check className="h-4 w-4" />
                    Finalizar
                  </>
                ) : (
                  <>
                    Próximo
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}