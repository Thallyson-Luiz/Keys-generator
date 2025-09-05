# 🔐 Keys Generator

<div align="center">

![Keys Generator](https://img.shields.io/badge/Keys%20Generator-v1.0.0-blue?style=for-the-badge&logo=key)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)
![Security](https://img.shields.io/badge/Security-100%25%20Local-brightgreen?style=for-the-badge)

**Gerador de senhas seguro, moderno e totalmente personalizável**

[![Demo](https://img.shields.io/badge/🚀%20Live%20Demo-Acessar-blue?style=for-the-badge)](http://127.0.0.1:8000)
[![Documentation](https://img.shields.io/badge/📚%20Documentação-Completa-blue?style=for-the-badge)](#documentação)

</div>

---

## 📋 Índice

- [Visão Geral](#-visão-geral)
- [Características](#-características)
- [Tipos de Senha](#-tipos-de-senha)
- [Instalação](#-instalação)
- [Uso](#-uso)
- [Arquitetura](#-arquitetura)
- [Segurança](#-segurança)
- [Desenvolvimento](#-desenvolvimento)
- [Contribuição](#-contribuição)
- [Licença](#-licença)

---

## 🎯 Visão Geral

O **Keys Generator** é uma aplicação web moderna e segura para geração de senhas, desenvolvida com tecnologias web padrão. A aplicação oferece 10 tipos diferentes de algoritmos de geração, interface responsiva e design minimalista, garantindo máxima segurança através de processamento 100% local.

### 🎨 Design Philosophy

- **Minimalismo**: Interface limpa e focada na funcionalidade
- **Acessibilidade**: Compatível com leitores de tela e navegadores modernos
- **Responsividade**: Experiência otimizada em todos os dispositivos
- **Performance**: Carregamento rápido e animações suaves

---

## ✨ Características

### 🔒 Segurança
- ✅ **Geração Local**: Todas as senhas são criadas no navegador
- ✅ **Zero Transmissão**: Nenhum dado é enviado para servidores externos
- ✅ **Algoritmos Seguros**: Uso de `crypto.getRandomValues()` quando disponível
- ✅ **Cálculo de Entropia**: Análise matemática da força da senha

### 🎨 Interface
- ✅ **Design Moderno**: Tema branco e azul com gradientes suaves
- ✅ **Tema Dark/Light**: Alternância automática baseada na preferência do sistema
- ✅ **Animações**: Transições e efeitos visuais polidos com animações de entrada
- ✅ **Responsivo**: Adaptação automática para mobile, tablet e desktop
- ✅ **Acessível**: Suporte completo a tecnologias assistivas
- ✅ **UI Polida**: Elementos visuais refinados com bordas visíveis e setas de select customizadas

### ⚡ Performance
- ✅ **Carregamento Rápido**: Arquivos otimizados e comprimidos
- ✅ **Sem Dependências Externas**: Apenas Bootstrap e Font Awesome via CDN
- ✅ **Código Limpo**: Estrutura modular e bem documentada
- ✅ **Código Otimizado**: Eliminação de duplicações e otimizações implementadas
- ✅ **Tratamento de Erros**: Validação robusta e fallbacks para funcionalidades modernas

---

## 🔑 Tipos de Senha

| Tipo | Descrição | Comprimento | Uso Recomendado |
|------|-----------|-------------|------------------|
| **Personalizadas** | Controle total sobre caracteres | 4-128 | Máxima flexibilidade |
| **Numéricas** | Apenas dígitos (0-9) | 4-32 | PINs, códigos numéricos |
| **Alfabéticas Simples** | Minúsculas OU maiúsculas | 4-32 | Códigos alfabéticos básicos |
| **Alfanuméricas** | Letras + números | 4-32 | Senhas básicas seguras |
| **Com Símbolos** | Letras + números + símbolos | 6-32 | Alta segurança |
| **Complexas** | Obrigatório: a-z + A-Z + 0-9 + símbolos | 8-32 | Corporativo, bancário |
| **Legíveis** | Sílabas pronunciáveis + números | 6-20 | Fáceis de memorizar |
| **Frases-senha** | 2-4 palavras + separador | 4-20 | Memoráveis e seguras |
| **PIN** | Dígitos com tamanho fixo | 4, 6 ou 8 | Cartões, acesso rápido |
| **Wi-Fi Style** | Longas com mistura obrigatória | 12-32 | Redes, sistemas críticos |

### 📊 Análise de Entropia

A força das senhas é calculada matematicamente:

```
Entropia (bits) = Comprimento × log₂(Tamanho do Alfabeto)
```

**Exemplos de Entropia:**
- PIN 4 dígitos: ~13 bits
- Alfanumérico 8 chars: ~48 bits  
- Com símbolos 12 chars: ~78 bits
- Complexo 16 chars: ~104 bits

---

## 🚀 Instalação

### Pré-requisitos

- Navegador web moderno (Chrome 60+, Firefox 55+, Safari 12+, Edge 79+)
- Servidor web local (opcional, mas recomendado)

### Instalação Rápida

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/Keys-generator.git
cd Keys-generator

# 2. Inicie um servidor local
python3 -m http.server 8000
# ou
npx http-server
# ou
php -S localhost:8000

# 3. Acesse no navegador
open http://localhost:8000
```

### Instalação para Desenvolvimento

```bash
# Clone e configure
git clone https://github.com/seu-usuario/Keys-generator.git
cd Keys-generator

# Instale o Sass (Ubuntu/Debian)
sudo snap install dart-sass

# Compile os estilos
dart-sass sass/style.scss css/style.css --style=compressed

# Inicie o servidor de desenvolvimento
python3 -m http.server 8000
```

---

## 💻 Uso

### Interface Principal

1. **Seleção de Tipo**: Escolha entre 10 tipos de senha disponíveis (padrão: Personalizadas)
2. **Configuração**: Ajuste comprimento e opções específicas
3. **Tema**: Alternância automática entre tema claro e escuro baseado na preferência do sistema
4. **Geração**: Clique em "Gerar Senha" para criar uma nova senha
5. **Análise**: Visualize força, entropia e informações da senha
6. **Cópia**: Use o botão de cópia para área de transferência com fallback para navegadores antigos

### Configurações Avançadas

#### Personalizadas
- ✅ Minúsculas (a-z)
- ✅ Maiúsculas (A-Z)  
- ✅ Números (0-9)
- ✅ Símbolos (!@#$%^&*)

#### Frases-senha
- **Palavras**: 2-4 palavras aleatórias
- **Separadores**: Hífen, underscore, espaço, ponto
- **Números**: Opcional

#### PIN
- **Tamanhos**: 4, 6 ou 8 dígitos
- **Aplicação**: Cartões, códigos de acesso

---

## 🏗️ Arquitetura

### Estrutura do Projeto

```
Keys-generator/
├── 📁 assets/              # Recursos estáticos
├── 📁 css/                 # CSS compilado
│   └── style.css          # Estilos principais
├── 📁 js/                  # JavaScript
│   └── main.js            # Lógica da aplicação
├── 📁 sass/                # Sass source
│   ├── style.scss         # Estilos principais
│   └── _variables.scss    # Variáveis e configurações
├── 📄 index.html           # Página principal
├── 📄 favicon.svg          # Ícone da aplicação
├── 📄 README.md           # Documentação
└── 📄 LICENSE              # Licença MIT
```

### Tecnologias Utilizadas

| Tecnologia | Versão | Propósito |
|------------|--------|-----------|
| **HTML5** | - | Estrutura semântica |
| **CSS3** | - | Estilos e animações |
| **Sass** | Dart Sass | Pré-processamento CSS |
| **JavaScript** | ES6+ | Lógica da aplicação |
| **Bootstrap** | 5.3.0 | Framework CSS |
| **Font Awesome** | 6.4.0 | Ícones |

### Padrões de Desenvolvimento

- **Mobile First**: Design responsivo otimizado para mobile
- **Progressive Enhancement**: Funcionalidade básica sem JavaScript
- **Semantic HTML**: Estrutura acessível e semântica
- **CSS Grid/Flexbox**: Layout moderno e flexível
- **ES6+ Modules**: Código JavaScript modular

---

## 🔐 Segurança

### Geração Segura

```javascript
// Uso de crypto.getRandomValues() quando disponível
const secureRandom = (max) => {
    if (window.crypto && window.crypto.getRandomValues) {
        const array = new Uint32Array(1);
        window.crypto.getRandomValues(array);
        return array[0] % max;
    }
    return Math.floor(Math.random() * max);
};
```

### Características de Segurança

- **Localização**: Processamento 100% no cliente
- **Isolamento**: Nenhuma comunicação externa
- **Entropia**: Cálculo matemático da força
- **Validação**: Verificação de critérios de segurança
- **Auditoria**: Código aberto para revisão

### Compliance

- ✅ **GDPR**: Sem coleta de dados pessoais
- ✅ **LGPD**: Processamento local de dados
- ✅ **OWASP**: Seguindo práticas de segurança web
- ✅ **WCAG**: Acessibilidade web padrão

---

## 🛠️ Desenvolvimento

### Scripts Disponíveis

```bash
# Compilar Sass
dart-sass sass/style.scss css/style.css --style=compressed

# Servidor de desenvolvimento
python3 -m http.server 8000

# Verificar linting
# (Use o linter do seu proprio editor)
```

### Estrutura do Código

#### JavaScript (main.js)
```javascript
class PasswordGenerator {
    constructor()           // Inicialização com constantes de caracteres
    initializeElements()    // Seleção de elementos DOM com validação
    validateElements()      // Verificação de elementos críticos
    bindEvents()           // Event listeners e detecção de mudanças de tema
    generatePassword()     // Lógica principal com mapeamento otimizado
    calculateEntropy()     // Análise de segurança
    copyPassword()         // Cópia com fallbacks para navegadores antigos
    setTheme()             // Gerenciamento de temas claro/escuro
}
```

#### Sass (style.scss)
```scss
// Variáveis modernas
@use 'variables' as *;
@use 'sass:color';

// Componentes otimizados
.btn, .card, .form-control, .form-range, .form-select

// Temas
body.dark-theme // Tema escuro blackout
.form-select // Setas customizadas para ambos os temas

// Animações
@keyframes fadeInUp, scaleIn, pulse, slideInRight
.page-load, .page-load-delay-* // Animações de entrada

// Responsividade
@media queries
```

### Contribuindo

1. **Fork** o projeto
2. **Crie** uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** suas mudanças (`git commit -m 'Add AmazingFeature'`)
4. **Push** para a branch (`git push origin feature/AmazingFeature`)
5. **Abra** um Pull Request

---

## 🎉 Funcionalidades da Versão 1.0.0

### ✨ Recursos Implementados
- ✅ **10 Tipos de Senha**: Numéricas, Alfabéticas, Alfanuméricas, Com Símbolos, Complexas, Legíveis, Frases-senha, Personalizadas, PIN e Wi-Fi Style
- ✅ **Tema Dark/Light**: Alternância automática baseada na preferência do sistema
- ✅ **Interface Responsiva**: Design moderno e minimalista com animações suaves
- ✅ **Geração Segura**: Algoritmos criptograficamente seguros com processamento 100% local
- ✅ **Análise de Entropia**: Cálculo matemático da força das senhas
- ✅ **Cópia para Área de Transferência**: Com fallbacks para navegadores antigos
- ✅ **Animações de Entrada**: Efeitos visuais polidos no carregamento da página
- ✅ **UI Otimizada**: Elementos visuais refinados com bordas visíveis e setas customizadas

### 🛠️ Tecnologias Utilizadas
- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Pré-processamento**: Sass (Dart Sass)
- **Framework**: Bootstrap 5.3.0
- **Ícones**: Font Awesome 6.4.0
- **Compilação**: Dart Sass para CSS otimizado

### 🔧 Arquitetura
- **Modular**: Código organizado em classes e módulos
- **Responsivo**: Mobile-first design
- **Acessível**: Compatível com tecnologias assistivas
- **Performático**: Carregamento rápido e otimizado

---

## 🤝 Contribuição

### Como Contribuir

1. **Reporte Bugs**: Use o sistema de Issues do GitHub
2. **Sugira Features**: Abra uma Issue com a tag "enhancement"
3. **Envie Pull Requests**: Siga as diretrizes de contribuição
4. **Documente**: Mantenha a documentação atualizada

### Diretrizes

- **Código Limpo**: Siga padrões de código consistentes
- **Testes**: Teste suas mudanças em diferentes navegadores
- **Documentação**: Atualize README e comentários
- **Acessibilidade**: Mantenha padrões de acessibilidade

---

## 📞 Suporte

### Canais de Suporte

- **Issues**: [GitHub Issues](https://github.com/Thallyson-Luiz/Keys-generator/issues)
- **Discussões**: [GitHub Discussions](https://github.com/Thallyson-Luiz/Keys-generator/discussions)
- **Email**: suporte@keysgenerator.com

### FAQ

**P: As senhas são seguras?**
R: Sim, todas as senhas são geradas localmente usando algoritmos criptograficamente seguros.

**P: Posso usar em produção?**
R: Sim, a aplicação é adequada para uso em produção e ambientes corporativos. Esta é a primeira versão estável com todas as funcionalidades principais implementadas.

**P: Funciona offline?**
R: Sim, após o carregamento inicial, funciona completamente offline.

**P: O tema escuro funciona corretamente?**
R: Sim, o tema escuro é aplicado automaticamente baseado na preferência do sistema e pode ser alternado manualmente.

**P: As setas dos selects funcionam em todos os temas?**
R: Sim, as setas dos selects foram implementadas e funcionam perfeitamente tanto no tema claro quanto no escuro.

**P: Esta é a primeira versão?**
R: Sim, esta é a versão 1.0.0 - a primeira versão estável do Keys Generator com todas as funcionalidades principais implementadas e testadas.

---

## 📄 Licença

Este projeto está licenciado sob a **Licença MIT** - veja o arquivo [LICENSE](LICENSE) para detalhes.

```
MIT License

Copyright (c) 2025 Keys Generator

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

<div align="center">

**Desenvolvido com ❤️ por Thallyson Luiz para segurança digital - Versão 1.0.0**

[![GitHub](https://img.shields.io/badge/GitHub-Repository-black?style=for-the-badge&logo=github)](https://github.com/seu-usuario/Keys-generator)
[![Stars](https://img.shields.io/github/stars/seu-usuario/Keys-generator?style=for-the-badge)](https://github.com/seu-usuario/Keys-generator/stargazers)
[![Forks](https://img.shields.io/github/forks/seu-usuario/Keys-generator?style=for-the-badge)](https://github.com/seu-usuario/Keys-generator/network)

</div>