export const programacao = [
    {
        diaSemana: 0,
        label: 'Domingo',
        eventos: [
            { nome: 'Escola Bíblica Dominical', hora: '16:00', classificacao: 'ebd' },
            { nome: 'Culto Evangelístico', hora: '17:00', classificacao: 'culto'},
        ],
    },
    {
        diaSemana: 1,
        label: 'Segunda-feira',
        eventos: [
            { nome: 'Consagração', hora: '06:00', classificacao: 'consagracao' },
            { nome: 'Jardim de Oração', hora: '14:00', classificacao: 'jardim' },
        ],
    },
    {
        diaSemana: 2,
        label: 'Terça-feira',
        eventos: [
            { nome: 'Consagração', hora: '06:00', classificacao: 'consagracao' },
            { nome: 'Feliz Idade', hora: '15:00', classificacao: 'encontro', departamento: 'ancias' },
            { nome: 'Geração Eleita', hora: '19:00', classificacao: 'encontro', departamento: 'adolescentes' },
            { nome: 'Discipulado', hora: '19:00', classificacao: 'discipulado' },
        ],
    },
    {
        diaSemana: 3,
        label: 'Quarta-feira',
        eventos: [
            { nome: 'Consagração', hora: '06:00', classificacao: 'consagracao' },
            { nome: 'Culto de Oração e Doutrina', hora: '19:00', classificacao: 'culto' },
        ],
    },
    {
        diaSemana: 4,
        label: 'Quinta-feira',
        eventos: [
            { nome: 'Consagração', hora: '06:00', classificacao: 'consagracao' },
            { nome: 'Mulher Cristã em Missão - MCM', hora: '19:00', classificacao: 'encontro', departamento: 'mulheres' },
        ],
    },
    {
        diaSemana: 5,
        label: 'Sexta-feira',
        eventos: [
            { nome: 'Consagração', hora: '06:00', classificacao: 'consagracao' },
            { nome: 'União de Homens – Gideões de Cristo', hora: '19:00', classificacao: 'encontro', departamento: 'homens' },
        ],
    },
    {
        diaSemana: 6,
        label: 'Sábado',
        eventos: [
            { nome: 'Consagração', hora: '06:00', classificacao: 'consagracao' },
            { nome: 'Adonai (Crianças de 02 até 11 anos)', hora: '15:30', classificacao: 'encontro', departamento: 'crianças' },
            { nome: 'Seguidores de Cristo', hora: '18:00', classificacao: 'encontro', departamento: 'jovens' }
        ],
    },
];
