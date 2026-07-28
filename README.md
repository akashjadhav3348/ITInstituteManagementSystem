# ITInstituteManagementSystem
```
ITInstituteManagementSystem
├─ .devin
│  └─ config.local.json
├─ ITInstituteManagementSystem.API
│  ├─ appsettings.Development.json
│  ├─ appsettings.json
│  ├─ Controllers
│  │  └─ AuthController.cs
│  ├─ ITInstituteManagementSystem.API.csproj
│  ├─ ITInstituteManagementSystem.API.http
│  ├─ Program.cs
│  └─ Properties
│     └─ launchSettings.json
├─ ITInstituteManagementSystem.Application
│  ├─ Class1.cs
│  ├─ Common
│  │  ├─ Behaviors
│  │  │  └─ ValidationBehavior.cs
│  │  └─ Interfaces
│  │     ├─ IEmailService.cs
│  │     ├─ IJwtTokenGenerator.cs
│  │     ├─ IPasswordHasher.cs
│  │     ├─ IRefreshTokenRepository.cs
│  │     ├─ IUnitOfWork.cs
│  │     └─ IUserRepository.cs
│  ├─ DependencyInjection.cs
│  ├─ Features
│  │  └─ Authentication
│  │     └─ Commands
│  │        ├─ LoginCommand.cs
│  │        ├─ LoginCommandHandler.cs
│  │        ├─ LoginCommandValidator.cs
│  │        ├─ LoginResponse.cs
│  │        ├─ RefreshTokenCommand.cs
│  │        ├─ RegisterCommand.cs
│  │        ├─ RegisterCommandHandler.cs
│  │        ├─ RegisterCommandValidator.cs
│  │        └─ RegisterResponse.cs
│  └─ ITInstituteManagementSystem.Application.csproj
├─ ITInstituteManagementSystem.Domain
│  ├─ Class1.cs
│  ├─ Common
│  │  └─ BaseEntity.cs
│  ├─ Entities
│  │  ├─ RefreshToken.cs
│  │  └─ User.cs
│  └─ ITInstituteManagementSystem.Domain.csproj
├─ ITInstituteManagementSystem.Infrastructure
│  ├─ DependencyInjection.cs
│  ├─ Email
│  │  └─ EmailService.cs
│  ├─ ITInstituteManagementSystem.Infrastructure.csproj
│  ├─ Repositories
│  │  └─ RefreshTokenRepository.cs
│  └─ Security
│     ├─ JwtTokenGenerator.cs
│     └─ PasswordHasher.cs
├─ ITInstituteManagementSystem.Persistence
│  ├─ Class1.cs
│  ├─ Context
│  │  └─ ApplicationDbContext.cs
│  ├─ DependencyInjection.cs
│  ├─ ITInstituteManagementSystem.Persistence.csproj
│  ├─ Repositories
│  │  └─ UserRepository.cs
│  └─ UnitOfWork.cs
├─ ITInstituteManagementSystem.Shared
│  ├─ Class1.cs
│  └─ ITInstituteManagementSystem.Shared.csproj
├─ ITInstituteManagementSystem.sln
└─ README.md

```