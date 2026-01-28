CREATE TABLE `arquitetos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`nomeEscritorio` varchar(255),
	`descricao` text,
	`endereco` text,
	`latitude` decimal(10,8),
	`longitude` decimal(11,8),
	`telefone` varchar(20),
	`website` varchar(255),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `arquitetos_id` PRIMARY KEY(`id`),
	CONSTRAINT `arquitetos_userId_unique` UNIQUE(`userId`)
);
--> statement-breakpoint
CREATE TABLE `arquivos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`obraId` int NOT NULL,
	`uploadedBy` int NOT NULL,
	`nome` varchar(255) NOT NULL,
	`tipo` enum('planta','render','pdf','imagem','outro') NOT NULL,
	`url` text NOT NULL,
	`fileKey` text NOT NULL,
	`tamanho` int,
	`versao` int DEFAULT 1,
	`descricao` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `arquivos_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `chatParticipantes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`obraId` int NOT NULL,
	`usuarioId` int NOT NULL,
	`ultimaLeitura` datetime,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `chatParticipantes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `compromissos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`arquitetoId` int NOT NULL,
	`obraId` int,
	`titulo` varchar(255) NOT NULL,
	`descricao` text,
	`tipo` enum('reuniao','visita','entrega','outro') NOT NULL,
	`dataHora` datetime NOT NULL,
	`duracao` int,
	`local` text,
	`participantes` json,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `compromissos_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `etapas` (
	`id` int AUTO_INCREMENT NOT NULL,
	`obraId` int NOT NULL,
	`nome` varchar(255) NOT NULL,
	`descricao` text,
	`ordem` int,
	`concluida` boolean DEFAULT false,
	`dataInicio` datetime,
	`dataFim` datetime,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `etapas_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `fornecedores` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`nomeEmpresa` varchar(255) NOT NULL,
	`tipoServico` enum('vidracaria','metalurgica','marcenaria','moveis','persianas','piso','iluminacao','outro') NOT NULL,
	`descricao` text,
	`endereco` text,
	`latitude` decimal(10,8),
	`longitude` decimal(11,8),
	`telefone` varchar(20),
	`email` varchar(320),
	`website` varchar(255),
	`cnpj` varchar(20),
	`certificacoes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `fornecedores_id` PRIMARY KEY(`id`),
	CONSTRAINT `fornecedores_userId_unique` UNIQUE(`userId`)
);
--> statement-breakpoint
CREATE TABLE `mensagens` (
	`id` int AUTO_INCREMENT NOT NULL,
	`obraId` int NOT NULL,
	`usuarioId` int NOT NULL,
	`conteudo` text NOT NULL,
	`tipo` enum('texto','imagem','arquivo') DEFAULT 'texto',
	`arquivoId` int,
	`lido` boolean DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `mensagens_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `notificacoes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`usuarioId` int NOT NULL,
	`titulo` varchar(255) NOT NULL,
	`conteudo` text,
	`tipo` enum('obra','mensagem','entrega','status','outro') NOT NULL,
	`obraId` int,
	`lida` boolean DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `notificacoes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `obraClientes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`obraId` int NOT NULL,
	`clienteId` int NOT NULL,
	`tipoCliente` enum('proprietario','responsavel','outro') DEFAULT 'proprietario',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `obraClientes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `obraFornecedores` (
	`id` int AUTO_INCREMENT NOT NULL,
	`obraId` int NOT NULL,
	`fornecedorId` int NOT NULL,
	`funcao` varchar(255),
	`status` enum('ativo','concluido','pausado') DEFAULT 'ativo',
	`dataInicio` datetime,
	`dataFim` datetime,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `obraFornecedores_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `obras` (
	`id` int AUTO_INCREMENT NOT NULL,
	`arquitetoId` int NOT NULL,
	`clienteId` int,
	`nomeObra` varchar(255) NOT NULL,
	`descricao` text,
	`endereco` text,
	`latitude` decimal(10,8),
	`longitude` decimal(11,8),
	`foto` text,
	`progresso` int DEFAULT 0,
	`status` enum('planejamento','andamento','concluida','pausada') DEFAULT 'planejamento',
	`dataInicio` datetime,
	`dataFimPrevista` datetime,
	`dataFimReal` datetime,
	`observacoes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `obras_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` MODIFY COLUMN `role` enum('admin','user','fornecedor','cliente') NOT NULL DEFAULT 'user';--> statement-breakpoint
ALTER TABLE `users` ADD `phone` varchar(20);--> statement-breakpoint
ALTER TABLE `users` ADD `avatar` text;