# ETEPB - Escola Técnica e de Educação Profissional

![ETEPB Logo](https://img.shields.io/badge/ETEPB-Escola%20T%C3%A9cnica-2563eb?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Online-10b981?style=for-the-badge)
![Version](https://img.shields.io/badge/Version-1.0.0-f59e0b?style=for-the-badge)

## 📚 Sobre o Projeto

O site da **ETEPB** (Escola Técnica e de Educação Profissional) é uma plataforma web moderna e responsiva desenvolvida para apresentar a instituição, seus cursos técnicos e profissionalizantes, além de facilitar o processo de inscrição de novos alunos.

### 🎯 Objetivo

Fornecer uma experiência digital completa e profissional para:
- Divulgar os cursos oferecidos pela escola
- Facilitar o processo de pré-inscrição online
- Demonstrar a infraestrutura e diferenciais da instituição
- Apresentar depoimentos de alunos e taxa de empregabilidade
- Estabelecer canal direto de comunicação com interessados

---

## ✨ Funcionalidades Implementadas

### ✅ Seções do Site

- **Hero Section**: Apresentação impactante com estatísticas e CTAs
- **Sobre Nós**: História, missão, valores e diferenciais da escola
- **Cursos**: Catálogo completo com filtros por área (Tecnologia, Saúde, Gestão, Indústria)
- **Inscrições**: Formulário de pré-inscrição online com validação
- **Depoimentos**: Avaliações de alunos formados
- **Galeria**: Fotos das instalações e laboratórios
- **Notícias**: Eventos e novidades da escola
- **Contato**: Formulário, informações e mapa de localização
- **Newsletter**: Cadastro para receber novidades
- **WhatsApp**: Botão flutuante para atendimento direto

### 🎨 Características do Design

- **Design Moderno e Profissional**: Cores institucionais (azul, branco e laranja)
- **Totalmente Responsivo**: Adaptado para desktop, tablet e mobile
- **Animações Suaves**: Transições e efeitos ao rolar a página
- **Navegação Intuitiva**: Menu fixo com indicação de seção ativa
- **Acessibilidade**: Estrutura semântica e ARIA labels
- **Performance Otimizada**: CSS e JavaScript otimizados

### 🛠️ Funcionalidades JavaScript

- Menu hambúrguer para mobile
- Filtro de cursos por categoria
- Validação de formulários (CPF, telefone, e-mail)
- Máscaras de entrada para CPF e telefone
- Lightbox para galeria de imagens
- Scroll suave entre seções
- Botão "voltar ao topo"
- Mensagens de feedback (sucesso/erro)
- Animações on scroll

---

## 📊 Cursos Oferecidos

### 💻 Tecnologia
- **Técnico em Informática** - 96% empregabilidade
- **Técnico em Mecatrônica** - 94% empregabilidade
- **Análise e Desenvolvimento** - 98% empregabilidade

### 🏥 Saúde
- **Técnico em Enfermagem** - 95% empregabilidade
- **Técnico em Análises Clínicas** - 92% empregabilidade
- **Técnico em Farmácia** - 90% empregabilidade

### 📊 Gestão
- **Técnico em Administração** - 88% empregabilidade
- **Técnico em Logística** - 91% empregabilidade
- **Técnico em Contabilidade** - 87% empregabilidade

### 🏭 Indústria
- **Técnico em Mecânica** - 97% empregabilidade
- **Técnico em Eletrotécnica** - 93% empregabilidade
- **Técnico em Segurança do Trabalho** - 90% empregabilidade

---

## 🚀 Tecnologias Utilizadas

### Frontend
- **HTML5**: Estrutura semântica e acessível
- **CSS3**: Estilização moderna com CSS Grid e Flexbox
- **JavaScript (ES6+)**: Interatividade e funcionalidades dinâmicas

### Bibliotecas CDN
- **Google Fonts**: Inter e Poppins
- **Font Awesome 6.4.0**: Ícones vetoriais
- **Google Maps Embed API**: Mapa de localização

### Recursos
- **CSS Variables**: Temas e cores consistentes
- **CSS Animations**: Transições e efeitos visuais
- **Intersection Observer API**: Animações on scroll
- **FormData API**: Manipulação de formulários

---

## 📁 Estrutura do Projeto

```
etepb-website/
│
├── index.html              # Página principal
│
├── css/
│   └── style.css          # Estilos principais
│
├── js/
│   └── main.js            # JavaScript principal
│
└── README.md              # Documentação
```

---

## 🔗 URIs e Funcionalidades

### Páginas e Seções

| URI / Âncora | Descrição | Funcionalidade |
|--------------|-----------|----------------|
| `/` ou `index.html` | Página inicial | Site completo em single page |
| `#home` | Hero section | Apresentação inicial com estatísticas |
| `#about` | Sobre a escola | História, missão e valores |
| `#courses` | Catálogo de cursos | Lista com filtros por área |
| `#enrollment` | Inscrições | Formulário de pré-inscrição |
| `#testimonials` | Depoimentos | Avaliações de alunos |
| `#gallery` | Galeria | Fotos das instalações |
| `#news` | Notícias | Eventos e novidades |
| `#contact` | Contato | Formulário e informações |

### Formulários Funcionais

1. **Formulário de Pré-Inscrição** (`#enrollmentForm`)
   - Validação de CPF, e-mail e telefone
   - Máscaras de entrada automáticas
   - Feedback visual de sucesso/erro

2. **Formulário de Contato** (`#contactForm`)
   - Envio de mensagens
   - Validação de campos obrigatórios

3. **Newsletter** (`#newsletterForm`)
   - Cadastro de e-mail
   - Validação de formato

### Funcionalidades Interativas

- **Filtro de Cursos**: Botões que filtram por área (Tecnologia, Saúde, Gestão, Indústria)
- **Menu Mobile**: Hambúrguer menu responsivo
- **WhatsApp Flutuante**: Link direto para atendimento via WhatsApp
- **Lightbox de Imagens**: Galeria clicável com visualização ampliada
- **Scroll Suave**: Navegação entre seções com animação
- **Scroll to Top**: Botão para voltar ao topo da página

---

## 💡 Próximos Passos Recomendados

### 🔧 Melhorias Técnicas

1. **Backend Integration**
   - Implementar API REST para receber formulários
   - Banco de dados para armazenar inscrições
   - Sistema de e-mail automático (confirmação de inscrição)

2. **CMS (Content Management System)**
   - Painel administrativo para gerenciar cursos
   - Sistema de publicação de notícias
   - Gerenciamento de galeria de imagens

3. **Funcionalidades Adicionais**
   - Sistema de login para alunos
   - Portal do aluno (notas, frequência, materiais)
   - Pagamento online de matrículas
   - Chat ao vivo para atendimento
   - Sistema de agendamento de visitas

### 📈 Marketing Digital

4. **SEO e Analytics**
   - Implementar Google Analytics
   - Otimização para mecanismos de busca (SEO)
   - Meta tags Open Graph para redes sociais
   - Schema markup para rich snippets

5. **Integrações**
   - Integração com CRM (Salesforce, HubSpot)
   - Integração com redes sociais (feeds dinâmicos)
   - Pixel do Facebook e Google Ads
   - Sistema de avaliações (Google Reviews)

### 🎓 Conteúdo

6. **Expansão de Conteúdo**
   - Blog educacional com artigos
   - Vídeos dos cursos e instalações
   - Webinars e aulas demonstrativas
   - E-books gratuitos sobre carreiras
   - Depoimentos em vídeo de alunos

### 🔒 Segurança

7. **Segurança e Compliance**
   - Certificado SSL (HTTPS)
   - LGPD - Política de privacidade
   - CAPTCHA nos formulários (anti-spam)
   - Backup automático de dados

---

## 🎨 Paleta de Cores

| Cor | Hex | Uso |
|-----|-----|-----|
| Azul Principal | `#2563eb` | Branding, botões, links |
| Azul Escuro | `#1e40af` | Hover, gradientes |
| Azul Claro | `#3b82f6` | Destaques, gradientes |
| Laranja | `#f59e0b` | CTAs secundários, ícones |
| Branco | `#ffffff` | Background, textos em fundos escuros |
| Cinza Claro | `#f9fafb` | Background alternativo |
| Cinza Escuro | `#1f2937` | Textos, footer |

---

## 📱 Responsividade

O site é totalmente responsivo e foi testado nos seguintes breakpoints:

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: até 767px
- **Mobile Small**: até 480px

---

## 🌐 Navegadores Suportados

- ✅ Chrome (versão 90+)
- ✅ Firefox (versão 88+)
- ✅ Safari (versão 14+)
- ✅ Edge (versão 90+)
- ✅ Opera (versão 76+)

---

## 📞 Informações de Contato

### ETEPB - Escola Técnica e de Educação Profissional

- **Endereço**: Av. Educação Profissional, 1500 - Centro - São Paulo, SP - CEP: 01234-567
- **Telefone**: (11) 3456-7890
- **WhatsApp**: (11) 98765-4321
- **E-mail**: contato@etepb.edu.br
- **Matrículas**: matriculas@etepb.edu.br

### Horário de Atendimento
- Segunda a Sexta: 8h às 20h
- Sábados: 8h às 12h

### Redes Sociais
- Facebook: /etepboficial
- Instagram: @etepboficial
- YouTube: /etepboficial
- LinkedIn: /school/etepb

---

## 📄 Licença

© 2026 ETEPB - Escola Técnica e de Educação Profissional. Todos os direitos reservados.

---

## 🚀 Como Publicar

Para publicar este site e torná-lo acessível online, acesse a **aba Publish** na interface. O processo é simples e automatizado:

1. Clique na aba **Publish**
2. Clique no botão de publicação
3. Aguarde a confirmação
4. Receba a URL pública do seu site

O sistema cuidará de todo o processo de deployment automaticamente!

---

## 👨‍💻 Suporte ao Desenvolvimento

### Recursos Utilizados
- HTML5 Semantic Elements
- CSS3 Grid & Flexbox
- CSS Custom Properties (Variables)
- JavaScript ES6+ Features
- Intersection Observer API
- FormData API

### Boas Práticas Implementadas
- ✅ Código semântico e acessível
- ✅ Mobile-first approach
- ✅ Performance otimizada
- ✅ SEO-friendly structure
- ✅ Cross-browser compatibility
- ✅ Clean and maintainable code

---

## 📊 Estatísticas do Projeto

- **Linhas de Código HTML**: ~450
- **Linhas de Código CSS**: ~1,000
- **Linhas de Código JavaScript**: ~600
- **Páginas**: 1 (Single Page Application)
- **Seções**: 9
- **Formulários**: 3
- **Cursos Listados**: 12
- **Taxa de Empregabilidade Média**: 92%

---

## 🎓 Sobre a ETEPB

A ETEPB é uma escola de referência em educação técnica e profissional no Brasil, com mais de 25 anos de experiência formando profissionais qualificados para o mercado de trabalho. Com taxa de empregabilidade de 92%, a escola oferece mais de 50 cursos nas áreas de Tecnologia, Saúde, Gestão e Indústria.

### Números da ETEPB
- ✅ 15.000+ alunos formados
- ✅ 50+ cursos oferecidos
- ✅ 92% taxa de empregabilidade
- ✅ 25+ anos de experiência
- ✅ Parcerias com grandes empresas
- ✅ Certificação MEC reconhecida

---

**Desenvolvido com ❤️ para transformar o futuro profissional dos alunos** 🎓

---

## 📝 Changelog

### Versão 1.0.0 (10/02/2026)
- ✨ Lançamento inicial do site
- 🎨 Design moderno e responsivo
- 📱 Menu mobile funcional
- 🔍 Sistema de filtros de cursos
- 📝 Formulários com validação
- 🖼️ Galeria com lightbox
- 📱 Integração com WhatsApp
- 🚀 Animações e interatividade completa