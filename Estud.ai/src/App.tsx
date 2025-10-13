import { useState } from "react";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import { LoginScreen } from "./components/login-screen";
import { AIChat } from "./components/ai-chat";
import { StudyGroups } from "./components/study-groups";
import { SmartRecommendations } from "./components/smart-recommendations";
import { JobOpportunities } from "./components/job-opportunities";
import { AdminDashboard } from "./components/admin-dashboard";
import { CompanyDashboard } from "./components/company-dashboard";
import { SocialTimeline } from "./components/social-timeline";
import { UserProfile } from "./components/user-profile";
import { CompanyProfile } from "./components/company-profile";
import { ProfileSetup } from "./components/profile-setup";
import { DirectMessages } from "./components/direct-messages";
import { useMobile } from "./components/ui/use-mobile";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "./components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "./components/ui/avatar";
import {
  BookOpen,
  Users,
  Brain,
  Briefcase,
  BarChart3,
  Bot,
  Target,
  LogOut,
  User,
  Hash,
  Search,
  Bell,
  Plus,
  Settings,
  Home,
  Building2,
  MessageCircle,
} from "lucide-react";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<"user" | "admin" | "company">("user");
  const [userData, setUserData] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("timeline"); // Timeline como página principal
  const [showProfileSetup, setShowProfileSetup] = useState(false);
  const isMobile = useMobile();

  const handleLogin = (type: "user" | "admin" | "company", data: any) => {
    setUserType(type);
    setUserData(data);
    setIsLoggedIn(true);
    // Administradores e empresas vão direto para seus dashboards
    if (type === "admin") {
      setActiveTab("dashboard");
    } else if (type === "company") {
      setActiveTab("company-dashboard");
    } else {
      // Usuários novos veem o setup de perfil primeiro
      if (data.isNewUser) {
        setShowProfileSetup(true);
      } else {
        setActiveTab("timeline");
      }
    }
  };

  const handleProfileSetupComplete = (profileData: any) => {
    setUserData({ ...userData, ...profileData, isNewUser: false });
    setShowProfileSetup(false);
    setActiveTab("timeline");
  };

  const handleProfileSetupSkip = () => {
    setShowProfileSetup(false);
    setActiveTab("timeline");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserType("user");
    setUserData(null);
    setActiveTab("timeline");
  };

  // Mostrar tela de login se não estiver logado
  if (!isLoggedIn) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  // Mostrar setup de perfil para usuários novos
  if (showProfileSetup) {
    return (
      <ProfileSetup
        onComplete={handleProfileSetupComplete}
        onSkip={handleProfileSetupSkip}
      />
    );
  }

  // Navegação principal
  const navigationItems = userType === "user" ? [
    { id: "timeline", label: "HOME", icon: Home },
    { id: "messages", label: "Mensagens", icon: MessageCircle },
    { id: "ai-support", label: "Assistente IA", icon: Bot },
    { id: "study-groups", label: "Grupos de Estudo", icon: Users },
    { id: "recommendations", label: "Recomendações", icon: Brain },
    { id: "opportunities", label: "Oportunidades", icon: Briefcase },
  ] : userType === "company" ? [
    { id: "company-dashboard", label: "Dashboard", icon: Building2 },
    { id: "opportunities", label: "Ver Oportunidades", icon: Briefcase },
    { id: "profile", label: "Meu Perfil", icon: User },
    { id: "overview", label: "Visão Geral", icon: Target },
  ] : [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "overview", label: "Visão Geral", icon: Target },
  ];

  const secondaryItems = userType === "user" ? [
    { id: "overview", label: "Visão Geral", icon: Target },
  ] : [];

  const platformStats = {
    totalUsers: 2847,
    activeGroups: 23,
    questionsAnswered: 1254,
    opportunitiesPosted: 127,
    aiAccuracy: 87,
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        {/* Sidebar */}
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2 px-4 py-2">
              <div className="p-2 bg-gradient-blue-purple rounded-lg shadow-blue">
                <BookOpen className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="font-semibold text-gradient-blue-purple">Estud.AI</h1>
                <p className="text-xs text-muted-foreground">
                  Plataforma Educacional
                </p>
              </div>
            </div>
          </SidebarHeader>

          <SidebarContent>
            {/* Main Navigation */}
            <SidebarGroup>
              <SidebarGroupLabel>Principal</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navigationItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <SidebarMenuItem key={item.id}>
                        <SidebarMenuButton
                          onClick={() => setActiveTab(item.id)}
                          isActive={activeTab === item.id}
                        >
                          <Icon className="h-4 w-4" />
                          <span>{item.label}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            {/* Secondary Navigation */}
            {secondaryItems.length > 0 && (
              <SidebarGroup>
                <SidebarGroupLabel>Conta</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {secondaryItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <SidebarMenuItem key={item.id}>
                          <SidebarMenuButton
                            onClick={() => setActiveTab(item.id)}
                            isActive={activeTab === item.id}
                          >
                            <Icon className="h-4 w-4" />
                            <span>{item.label}</span>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      );
                    })}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            )}
          </SidebarContent>

          <SidebarFooter>
            <SidebarMenu>
              <SidebarMenuItem>
                <div className="flex items-center gap-2 px-2 py-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face" />
                    <AvatarFallback>
                      {userData?.name?.split(' ').map((n: string) => n[0]).join('') || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 text-left">
                    <p className="text-sm font-medium leading-none">
                      {userData?.name || 'Usuário'}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {userType === "admin" ? "Administrador" : 
                       userType === "company" ? "Empresa" : "Estudante"}
                    </p>
                  </div>
                </div>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={handleLogout}>
                  <LogOut className="h-4 w-4" />
                  <span>Sair</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
        </Sidebar>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Top Header */}
          <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="flex h-14 items-center justify-between px-4">
              <div className="flex items-center gap-2">
                <SidebarTrigger />
                {activeTab === "timeline" && (
                  <div className="flex items-center gap-2">
                    <Home className="h-4 w-4 text-muted-foreground" />
                    <h2 className="font-semibold">HOME</h2>
                  </div>
                )}
                {activeTab === "messages" && (
                  <div className="flex items-center gap-2">
                    <MessageCircle className="h-4 w-4 text-muted-foreground" />
                    <h2 className="font-semibold">Mensagens</h2>
                  </div>
                )}
                {activeTab === "profile" && (
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-muted-foreground" />
                    <h2 className="font-semibold">Perfil</h2>
                  </div>
                )}
                {activeTab === "ai-support" && (
                  <div className="flex items-center gap-2">
                    <Bot className="h-4 w-4 text-muted-foreground" />
                    <h2 className="font-semibold">Assistente IA</h2>
                  </div>
                )}
                {activeTab === "study-groups" && (
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <h2 className="font-semibold">Grupos de Estudo</h2>
                  </div>
                )}
                {activeTab === "recommendations" && (
                  <div className="flex items-center gap-2">
                    <Brain className="h-4 w-4 text-muted-foreground" />
                    <h2 className="font-semibold">Recomendações</h2>
                  </div>
                )}
                {activeTab === "opportunities" && (
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 text-muted-foreground" />
                    <h2 className="font-semibold">Oportunidades</h2>
                  </div>
                )}
                {activeTab === "dashboard" && (
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-muted-foreground" />
                    <h2 className="font-semibold">Dashboard</h2>
                  </div>
                )}
                {activeTab === "company-dashboard" && (
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    <h2 className="font-semibold">Dashboard Empresarial</h2>
                  </div>
                )}
                {activeTab === "overview" && (
                  <div className="flex items-center gap-2">
                    <Target className="h-4 w-4 text-muted-foreground" />
                    <h2 className="font-semibold">Visão Geral</h2>
                  </div>
                )}
              </div>
              
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm">
                  <Search className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Bell className="h-4 w-4" />
                </Button>
                <Badge variant="outline" className="text-xs">
                  Beta
                </Badge>
              </div>
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 overflow-auto">

            <div className="p-4 md:p-6">
              {/* Timeline - Página Principal */}
              {activeTab === "timeline" && <SocialTimeline />}

              {/* Messages */}
              {activeTab === "messages" && <DirectMessages />}

              {/* Profile */}
              {activeTab === "profile" && userType === "user" && <UserProfile />}
              {activeTab === "profile" && userType === "company" && <CompanyProfile companyData={userData} isOwnProfile={true} />}

              {/* AI Support */}
              {activeTab === "ai-support" && <AIChat />}

              {/* Study Groups */}
              {activeTab === "study-groups" && <StudyGroups currentUserId={userData?.id || "user-" + Date.now()} />}

              {/* Recommendations */}
              {activeTab === "recommendations" && <SmartRecommendations />}

              {/* Opportunities */}
              {activeTab === "opportunities" && <JobOpportunities />}

              {/* Admin Dashboard */}
              {activeTab === "dashboard" && <AdminDashboard />}

              {/* Company Dashboard */}
              {activeTab === "company-dashboard" && <CompanyDashboard companyData={userData} />}

              {/* Overview - Visão Geral */}
              {activeTab === "overview" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-semibold mb-2">
                      Bem-vindo ao Estud.AI
                      {userData?.name && `, ${userData.name}`}
                    </h2>
                    <p className="text-muted-foreground">
                      {userType === "admin"
                        ? "Painel administrativo para gerenciar e monitorar a plataforma educacional"
                        : userType === "company"
                        ? "Painel empresarial para publicar vagas, estágios e oportunidades de trabalho"
                        : "Uma plataforma educacional completa com inteligência artificial para otimizar seu aprendizado"}
                    </p>
                  </div>

                  {/* Platform Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    <div className="bg-card rounded-lg p-4 text-center border shadow-blue hover:shadow-purple transition-all duration-300">
                      <h3 className="text-xl font-semibold text-primary">
                        {platformStats.totalUsers.toLocaleString()}
                      </h3>
                      <p className="text-sm text-muted-foreground">Usuários Ativos</p>
                    </div>
                    <div className="bg-card rounded-lg p-4 text-center border shadow-blue hover:shadow-purple transition-all duration-300">
                      <h3 className="text-xl font-semibold text-secondary">
                        {platformStats.activeGroups}
                      </h3>
                      <p className="text-sm text-muted-foreground">Grupos Ativos</p>
                    </div>
                    <div className="bg-card rounded-lg p-4 text-center border shadow-blue hover:shadow-purple transition-all duration-300">
                      <h3 className="text-xl font-semibold text-primary">
                        {platformStats.questionsAnswered.toLocaleString()}
                      </h3>
                      <p className="text-sm text-muted-foreground">Dúvidas Respondidas</p>
                    </div>
                    <div className="bg-card rounded-lg p-4 text-center border shadow-blue hover:shadow-purple transition-all duration-300">
                      <h3 className="text-xl font-semibold text-secondary">
                        {platformStats.opportunitiesPosted}
                      </h3>
                      <p className="text-sm text-muted-foreground">Oportunidades</p>
                    </div>
                    <div className="bg-card rounded-lg p-4 text-center border shadow-blue hover:shadow-purple transition-all duration-300 hidden lg:block">
                      <h3 className="text-xl font-semibold text-gradient-blue-purple">
                        {platformStats.aiAccuracy}%
                      </h3>
                      <p className="text-sm text-muted-foreground">Precisão IA</p>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  {userType === "user" && (
                    <div>
                      <h2 className="text-lg font-semibold mb-4">Recursos Principais</h2>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {[
                          { id: "timeline", label: "HOME", icon: Home, desc: "Conecte-se e compartilhe", color: "text-primary" },
                          { id: "messages", label: "Mensagens", icon: MessageCircle, desc: "Converse com colegas", color: "text-secondary" },
                          { id: "ai-support", label: "Assistente IA", icon: Bot, desc: "Suporte inteligente", color: "text-primary" },
                          { id: "study-groups", label: "Grupos", icon: Users, desc: "Tutoria colaborativa", color: "text-secondary" },
                          { id: "opportunities", label: "Oportunidades", icon: Briefcase, desc: "Estágios e vagas", color: "text-primary" },
                        ].map((item) => {
                          const Icon = item.icon;
                          return (
                            <div
                              key={item.id}
                              className="bg-card rounded-lg p-4 cursor-pointer hover:shadow-blue hover:scale-105 transition-all duration-300 border"
                              onClick={() => setActiveTab(item.id)}
                            >
                              <div className="text-center">
                                <Icon className={`h-8 w-8 mx-auto mb-2 ${item.color}`} />
                                <h3 className="font-medium mb-1">{item.label}</h3>
                                <p className="text-xs text-muted-foreground hidden md:block">{item.desc}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Company Actions */}
                  {userType === "company" && (
                    <div>
                      <h2 className="text-lg font-semibold mb-4">Ações Rápidas</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div
                          className="bg-card rounded-lg p-6 cursor-pointer hover:shadow-blue hover:scale-105 transition-all duration-300 text-center border"
                          onClick={() => setActiveTab("company-dashboard")}
                        >
                          <Building2 className="h-12 w-12 mx-auto mb-4 text-primary" />
                          <h3 className="font-semibold mb-2">Gerenciar Publicações</h3>
                          <p className="text-sm text-muted-foreground">
                            Publique e gerencie vagas, estágios e cursos
                          </p>
                        </div>
                        <div
                          className="bg-card rounded-lg p-6 cursor-pointer hover:shadow-purple hover:scale-105 transition-all duration-300 text-center border"
                          onClick={() => setActiveTab("opportunities")}
                        >
                          <Briefcase className="h-12 w-12 mx-auto mb-4 text-secondary" />
                          <h3 className="font-semibold mb-2">Ver Oportunidades</h3>
                          <p className="text-sm text-muted-foreground">
                            Explore o mercado de trabalho na plataforma
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Admin Actions */}
                  {userType === "admin" && (
                    <div>
                      <h2 className="text-lg font-semibold mb-4">Ações Rápidas</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div
                          className="bg-card rounded-lg p-6 cursor-pointer hover:shadow-blue hover:scale-105 transition-all duration-300 text-center border"
                          onClick={() => setActiveTab("dashboard")}
                        >
                          <BarChart3 className="h-12 w-12 mx-auto mb-4 text-gradient-blue-purple" />
                          <h3 className="font-semibold mb-2">Dashboard Completo</h3>
                          <p className="text-sm text-muted-foreground">
                            Visualize métricas detalhadas e relatórios
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

          </main>

          {/* Floating Action Button for Timeline */}
          {activeTab === "timeline" && (
            <Button
              className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-gradient-blue-purple hover:bg-gradient-purple-blue shadow-blue transition-all duration-300"
              onClick={() => {
                // Trigger create post modal
                const createButton = document.querySelector('[data-create-post]') as HTMLElement;
                if (createButton) {
                  createButton.click();
                }
              }}
            >
              <Plus className="h-6 w-6 text-white" />
            </Button>
          )}
        </div>
      </div>
    </SidebarProvider>
  );
}