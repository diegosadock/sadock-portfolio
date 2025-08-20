import { Injectable } from '@angular/core';
import { ProjectRepository } from '../../core/domain/repositories/project.repository';
import { Project } from '../../core/domain/models/project.model';

@Injectable({ providedIn: 'root' })
export class ProjectRepositoryImpl implements ProjectRepository {
    // propriedade obrigatória
    projects: Project[] = [
        {
            id: 'nexus',
            title: 'Nexus Profissional',
            role: 'Desenvolvedor Backend Jr',
            period: 'Jul 2025 — atual',
            description:
                'Plataforma que conecta jovens talentos a oportunidades. Participei da arquitetura e desenvolvimento do backend (APIs REST, JWT, modelagem relacional, integrações).',
            tech: ['Java', 'Spring Boot', 'JPA', 'MySQL', 'JWT', 'Docker', 'Swagger'],
            image: 'assets/nexus_logo.png',
            badges: ['Finalista Shark HUB 2025.1'],
            link: 'https://nexus-boostia.vercel.app/'
        },
        {
            id: 'flowland',
            title: 'Flowland MC',
            period: 'jun 2023 — jun 2024',
            description:
                'Servidor Minecraft (Flow Podcast) com foco em performance, segurança e customização. Atuei em backend, deploy, integrações e coordenação técnica.',
            tech: ['Java', 'Kotlin', 'MySQL', 'Spigot', 'Paper', 'Waterfall', 'Firebase'],
            image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWf38_7ZTSMDWacT6Lf7-j6liFUAcKEUb7lw&s'
        },
        {
            id: 'clinic',
            title: 'Sistema de Clínica de Fisioterapia',
            period: 'Projeto Pessoal',
            description:
                'Sistema completo de gerenciamento com prontuários, upload de exames e painel com autenticação. Backend Spring Boot, Frontend Angular, deploy com Docker.',
            tech: ['Spring Boot', 'Angular', 'MySQL', 'Docker'],
            image: 'assets/isiflix_logo.jpg'
        },
        {
            id: 'truedev',
            title: 'TrueDev — API de E-commerce 💎',
            period: 'Backend solo • Código aberto',
            description:
                'API RESTful para e-commerce com JWT, segurança nas rotas, Swagger e arquitetura escalável.',
            tech: ['Java', 'Spring Boot', 'JWT', 'JPA', 'MySQL', 'Swagger', 'Git'],
            image: 'assets/isiflix_logo.jpg',
            link: 'https://github.com/diegosadock/truedev-ecommerce-flaviabijoux'
        }
    ];

    getAll(): Project[] {
        return this.projects;
    }
}
