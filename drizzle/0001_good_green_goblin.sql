CREATE TABLE `arquivos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`obraId` int NOT NULL,
	`uploadedBy` int NOT NULL,
	`nome` varchar(255) NOT NULL,
	`tipo` enum('planta','render','pdf','foto','outros') NOT NULL,
	`fileKey` varchar(512) NOT NULL,
	`url` text NOT NULL,
	`mimeType` varchar(100),
	`tamanho` int,
	`versao` int NOT NULL DEFAULT 1,
	`arquivoPaiId` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `arquivos_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `etapas` (
	`id` int AUTO_INCREMENT NOT NULL,
	`obraId` int NOT NULL,
	`nome` varchar(255) NOT NULL,
	`descricao` text,
	`ordem` int NOT NULL,
	`concluida` boolean NOT NULL DEFAULT false,
	`dataConclusao` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `etapas_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `eventos` (
	`id` int AUTO_INCREMENT NOT NULL,
	`arquitetoId` int NOT NULL,
	`obraId` int,
	`titulo` varchar(255) NOT NULL,
	`descricao` text,
	`tipo` enum('reuniao','visita','entrega','outros') NOT NULL DEFAULT 'outros',
	`dataInicio` timestamp NOT NULL,
	`dataFim` timestamp,
	`localizacao` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `eventos_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `fornecedores` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`nomeEmpresa` varchar(255) NOT NULL,
	`tipoServico` enum('vidracaria','metalurgica','marcenaria','moveis','persianas','piso_vinilico','iluminacao','outros') NOT NULL,
	`endereco` text,
	`latitude` decimal(10,8),
	`longitude` decimal(11,8),
	`telefone` varchar(20),
	`whatsapp` varchar(20),
	`descricao` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `fornecedores_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `mensagens` (
	`id` int AUTO_INCREMENT NOT NULL,
	`obraId` int NOT NULL,
	`userId` int NOT NULL,
	`conteudo` text NOT NULL,
	`tipo` enum('texto','arquivo','sistema') NOT NULL DEFAULT 'texto',
	`arquivoUrl` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `mensagens_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `notificacoes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`tipo` enum('obra_atualizada','nova_mensagem','fornecedor_status','evento_proximo','outros') NOT NULL,
	`titulo` varchar(255) NOT NULL,
	`conteudo` text,
	`obraId` int,
	`lida` boolean NOT NULL DEFAULT false,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `notificacoes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `obraClientes` (
	`id` int AUTO_INCREMENT NOT NULL,
	`obraId` int NOT NULL,
	`clienteId` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `obraClientes_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `obraFornecedores` (
	`id` int AUTO_INCREMENT NOT NULL,
	`obraId` int NOT NULL,
	`fornecedorId` int NOT NULL,
	`funcao` varchar(255),
	`status` enum('aguardando','em_andamento','concluido','cancelado') NOT NULL DEFAULT 'aguardando',
	`observacoes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `obraFornecedores_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `obras` (
	`id` int AUTO_INCREMENT NOT NULL,
	`arquitetoId` int NOT NULL,
	`nome` varchar(255) NOT NULL,
	`descricao` text,
	`endereco` text,
	`imagemCapa` text,
	`progresso` int NOT NULL DEFAULT 0,
	`status` enum('planejamento','em_andamento','pausada','concluida') NOT NULL DEFAULT 'planejamento',
	`observacoes` text,
	`dataInicio` timestamp,
	`dataPrevisaoTermino` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `obras_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `users` MODIFY COLUMN `role` enum('arquiteto','fornecedor','cliente') NOT NULL DEFAULT 'cliente';--> statement-breakpoint
ALTER TABLE `users` ADD `phone` varchar(20);--> statement-breakpoint
ALTER TABLE `users` ADD `avatar` text;