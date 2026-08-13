-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "agendamentos" (
    "id" BIGSERIAL NOT NULL,
    "paciente_id" BIGINT NOT NULL,
    "medico_id" BIGINT NOT NULL,
    "especialidade_id" BIGINT NOT NULL,
    "inicio_em" TIMESTAMPTZ(6) NOT NULL,
    "fim_em" TIMESTAMPTZ(6) NOT NULL,
    "status" VARCHAR(30) NOT NULL,
    "tipo_atendimento" VARCHAR(30) NOT NULL DEFAULT 'PRESENCIAL',
    "motivo_consulta" VARCHAR(500),
    "observacoes" VARCHAR(1000),
    "confirmado_em" TIMESTAMPTZ(6),
    "presenca_em" TIMESTAMPTZ(6),
    "cancelado_em" TIMESTAMPTZ(6),
    "motivo_cancelamento" VARCHAR(500),
    "agendamento_origem_id" BIGINT,
    "criado_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "criado_por" BIGINT,
    "atualizado_em" TIMESTAMPTZ(6),
    "atualizado_por" BIGINT,

    CONSTRAINT "agendamentos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "agendas_medicas" (
    "id" BIGSERIAL NOT NULL,
    "medico_id" BIGINT NOT NULL,
    "dia_semana" SMALLINT NOT NULL,
    "hora_inicio" TIME(6) NOT NULL,
    "hora_fim" TIME(6) NOT NULL,
    "intervalo_inicio" TIME(6),
    "intervalo_fim" TIME(6),
    "duracao_consulta_minutos" SMALLINT NOT NULL,
    "vigencia_inicio" DATE NOT NULL,
    "vigencia_fim" DATE,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "criado_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "criado_por" BIGINT,
    "atualizado_em" TIMESTAMPTZ(6),
    "atualizado_por" BIGINT,

    CONSTRAINT "agendas_medicas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "alergias" (
    "id" BIGSERIAL NOT NULL,
    "prontuario_id" BIGINT NOT NULL,
    "substancia" VARCHAR(180) NOT NULL,
    "reacao" VARCHAR(500),
    "gravidade" VARCHAR(20) NOT NULL DEFAULT 'NAO_INFORMADA',
    "observacoes" VARCHAR(500),
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "registrado_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "registrado_por" BIGINT,

    CONSTRAINT "alergias_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "atestados" (
    "id" BIGSERIAL NOT NULL,
    "consulta_id" BIGINT NOT NULL,
    "paciente_id" BIGINT NOT NULL,
    "medico_id" BIGINT NOT NULL,
    "data_inicio" DATE NOT NULL,
    "quantidade_dias" SMALLINT NOT NULL,
    "texto" TEXT NOT NULL,
    "cid" VARCHAR(20),
    "autorizacao_cid" BOOLEAN NOT NULL DEFAULT false,
    "emitido_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" VARCHAR(20) NOT NULL DEFAULT 'EMITIDO',
    "cancelado_em" TIMESTAMPTZ(6),
    "motivo_cancelamento" VARCHAR(500),

    CONSTRAINT "atestados_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "auditorias" (
    "id" BIGSERIAL NOT NULL,
    "usuario_id" BIGINT,
    "acao" VARCHAR(100) NOT NULL,
    "entidade" VARCHAR(100),
    "entidade_id" BIGINT,
    "descricao" VARCHAR(1000),
    "dados_anteriores" JSONB,
    "dados_novos" JSONB,
    "ip_origem" VARCHAR(45),
    "user_agent" VARCHAR(500),
    "ocorrido_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "auditorias_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "bloqueios_agenda" (
    "id" BIGSERIAL NOT NULL,
    "medico_id" BIGINT NOT NULL,
    "inicio_em" TIMESTAMPTZ(6) NOT NULL,
    "fim_em" TIMESTAMPTZ(6) NOT NULL,
    "motivo" VARCHAR(300) NOT NULL,
    "tipo" VARCHAR(30) NOT NULL,
    "criado_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "criado_por" BIGINT,
    "cancelado_em" TIMESTAMPTZ(6),
    "cancelado_por" BIGINT,

    CONSTRAINT "bloqueios_agenda_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "consultas" (
    "id" BIGSERIAL NOT NULL,
    "agendamento_id" BIGINT NOT NULL,
    "paciente_id" BIGINT NOT NULL,
    "medico_id" BIGINT NOT NULL,
    "iniciada_em" TIMESTAMPTZ(6) NOT NULL,
    "finalizada_em" TIMESTAMPTZ(6),
    "status" VARCHAR(30) NOT NULL,
    "queixa_principal" TEXT,
    "historia_doenca_atual" TEXT,
    "avaliacao" TEXT,
    "diagnostico" TEXT,
    "conduta" TEXT,
    "observacoes" TEXT,
    "criado_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "atualizado_em" TIMESTAMPTZ(6),

    CONSTRAINT "consultas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "especialidades" (
    "id" BIGSERIAL NOT NULL,
    "nome" VARCHAR(120) NOT NULL,
    "descricao" VARCHAR(500),
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "criado_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "criado_por" BIGINT,
    "atualizado_em" TIMESTAMPTZ(6),
    "atualizado_por" BIGINT,

    CONSTRAINT "especialidades_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "flyway_schema_history" (
    "installed_rank" INTEGER NOT NULL,
    "version" VARCHAR(50),
    "description" VARCHAR(200) NOT NULL,
    "type" VARCHAR(20) NOT NULL,
    "script" VARCHAR(1000) NOT NULL,
    "checksum" INTEGER,
    "installed_by" VARCHAR(100) NOT NULL,
    "installed_on" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "execution_time" INTEGER NOT NULL,
    "success" BOOLEAN NOT NULL,

    CONSTRAINT "flyway_schema_history_pk" PRIMARY KEY ("installed_rank")
);

-- CreateTable
CREATE TABLE "historicos_agendamento" (
    "id" BIGSERIAL NOT NULL,
    "agendamento_id" BIGINT NOT NULL,
    "status_anterior" VARCHAR(30),
    "status_novo" VARCHAR(30) NOT NULL,
    "inicio_anterior_em" TIMESTAMPTZ(6),
    "fim_anterior_em" TIMESTAMPTZ(6),
    "inicio_novo_em" TIMESTAMPTZ(6),
    "fim_novo_em" TIMESTAMPTZ(6),
    "motivo" VARCHAR(500),
    "alterado_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "alterado_por" BIGINT,

    CONSTRAINT "historicos_agendamento_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "itens_receita" (
    "id" BIGSERIAL NOT NULL,
    "receita_id" BIGINT NOT NULL,
    "medicamento" VARCHAR(200) NOT NULL,
    "dosagem" VARCHAR(100) NOT NULL,
    "via_administracao" VARCHAR(100),
    "frequencia" VARCHAR(150) NOT NULL,
    "duracao" VARCHAR(100),
    "quantidade" VARCHAR(100),
    "orientacoes" VARCHAR(500),
    "ordem" SMALLINT NOT NULL,

    CONSTRAINT "itens_receita_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "medicos" (
    "id" BIGSERIAL NOT NULL,
    "usuario_id" BIGINT NOT NULL,
    "nome_completo" VARCHAR(180) NOT NULL,
    "crm_numero" VARCHAR(20) NOT NULL,
    "crm_uf" CHAR(2) NOT NULL,
    "telefone" VARCHAR(20),
    "email" VARCHAR(180),
    "duracao_consulta_minutos" SMALLINT NOT NULL DEFAULT 30,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "criado_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "criado_por" BIGINT,
    "atualizado_em" TIMESTAMPTZ(6),
    "atualizado_por" BIGINT,

    CONSTRAINT "medicos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "medicos_especialidades" (
    "medico_id" BIGINT NOT NULL,
    "especialidade_id" BIGINT NOT NULL,
    "principal" BOOLEAN NOT NULL DEFAULT false,
    "criado_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "pk_medicos_especialidades" PRIMARY KEY ("medico_id","especialidade_id")
);

-- CreateTable
CREATE TABLE "pacientes" (
    "id" BIGSERIAL NOT NULL,
    "nome_completo" VARCHAR(180) NOT NULL,
    "cpf" VARCHAR(11) NOT NULL,
    "data_nascimento" DATE NOT NULL,
    "sexo" VARCHAR(30),
    "telefone" VARCHAR(20) NOT NULL,
    "telefone_secundario" VARCHAR(20),
    "email" VARCHAR(180),
    "nome_mae" VARCHAR(180),
    "cep" VARCHAR(8),
    "logradouro" VARCHAR(180),
    "numero" VARCHAR(20),
    "complemento" VARCHAR(100),
    "bairro" VARCHAR(100),
    "cidade" VARCHAR(100),
    "estado" VARCHAR(2),
    "observacoes" TEXT,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "criado_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "criado_por" BIGINT,
    "atualizado_em" TIMESTAMPTZ(6),
    "atualizado_por" BIGINT,

    CONSTRAINT "pacientes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "prontuarios" (
    "id" BIGSERIAL NOT NULL,
    "paciente_id" BIGINT NOT NULL,
    "tipo_sanguineo" VARCHAR(5),
    "historico_familiar" TEXT,
    "doencas_preexistentes" TEXT,
    "medicamentos_em_uso" TEXT,
    "observacoes_gerais" TEXT,
    "criado_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "criado_por" BIGINT,
    "atualizado_em" TIMESTAMPTZ(6),
    "atualizado_por" BIGINT,

    CONSTRAINT "prontuarios_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "receitas" (
    "id" BIGSERIAL NOT NULL,
    "consulta_id" BIGINT NOT NULL,
    "paciente_id" BIGINT NOT NULL,
    "medico_id" BIGINT NOT NULL,
    "orientacoes_gerais" TEXT,
    "emitida_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "validade_ate" DATE,
    "status" VARCHAR(20) NOT NULL DEFAULT 'EMITIDA',
    "cancelada_em" TIMESTAMPTZ(6),
    "motivo_cancelamento" VARCHAR(500),

    CONSTRAINT "receitas_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "refresh_tokens" (
    "id" BIGSERIAL NOT NULL,
    "usuario_id" BIGINT NOT NULL,
    "token_hash" VARCHAR(255) NOT NULL,
    "expira_em" TIMESTAMPTZ(6) NOT NULL,
    "revogado_em" TIMESTAMPTZ(6),
    "criado_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "ip_origem" VARCHAR(45),
    "user_agent" VARCHAR(500),

    CONSTRAINT "refresh_tokens_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "usuarios" (
    "id" BIGSERIAL NOT NULL,
    "nome" VARCHAR(150) NOT NULL,
    "email" VARCHAR(180) NOT NULL,
    "senha" VARCHAR(255) NOT NULL,
    "perfil" VARCHAR(30) NOT NULL,
    "ativo" BOOLEAN NOT NULL DEFAULT true,
    "ultimo_login_em" TIMESTAMPTZ(6),
    "criado_em" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "criado_por" BIGINT,
    "atualizado_em" TIMESTAMPTZ(6),
    "atualizado_por" BIGINT,

    CONSTRAINT "usuarios_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "idx_agendamentos_ativos_medico" ON "agendamentos"("medico_id", "inicio_em", "fim_em") WHERE ((status)::text = ANY ((ARRAY['AGENDADO'::character varying, 'CONFIRMADO'::character varying, 'PACIENTE_PRESENTE'::character varying, 'EM_ATENDIMENTO'::character varying])::text[]));

-- CreateIndex
CREATE INDEX "idx_agendamentos_ativos_paciente" ON "agendamentos"("paciente_id", "inicio_em", "fim_em") WHERE ((status)::text = ANY ((ARRAY['AGENDADO'::character varying, 'CONFIRMADO'::character varying, 'PACIENTE_PRESENTE'::character varying, 'EM_ATENDIMENTO'::character varying])::text[]));

-- CreateIndex
CREATE INDEX "idx_agendamentos_inicio" ON "agendamentos"("inicio_em");

-- CreateIndex
CREATE INDEX "idx_agendamentos_medico_inicio" ON "agendamentos"("medico_id", "inicio_em");

-- CreateIndex
CREATE INDEX "idx_agendamentos_paciente_inicio" ON "agendamentos"("paciente_id", "inicio_em");

-- CreateIndex
CREATE INDEX "idx_agendamentos_status" ON "agendamentos"("status");

-- CreateIndex
CREATE INDEX "idx_agendas_medicas_medico" ON "agendas_medicas"("medico_id", "dia_semana");

-- CreateIndex
CREATE INDEX "idx_alergias_prontuario" ON "alergias"("prontuario_id", "ativo");

-- CreateIndex
CREATE INDEX "idx_atestados_consulta" ON "atestados"("consulta_id");

-- CreateIndex
CREATE INDEX "idx_auditorias_acao" ON "auditorias"("acao");

-- CreateIndex
CREATE INDEX "idx_auditorias_entidade" ON "auditorias"("entidade", "entidade_id");

-- CreateIndex
CREATE INDEX "idx_auditorias_ocorrido_em" ON "auditorias"("ocorrido_em");

-- CreateIndex
CREATE INDEX "idx_auditorias_usuario" ON "auditorias"("usuario_id");

-- CreateIndex
CREATE INDEX "idx_bloqueios_agenda_medico_periodo" ON "bloqueios_agenda"("medico_id", "inicio_em", "fim_em");

-- CreateIndex
CREATE UNIQUE INDEX "uk_consultas_agendamento" ON "consultas"("agendamento_id");

-- CreateIndex
CREATE INDEX "idx_consultas_medico" ON "consultas"("medico_id", "iniciada_em");

-- CreateIndex
CREATE INDEX "idx_consultas_paciente" ON "consultas"("paciente_id", "iniciada_em");

-- CreateIndex
CREATE UNIQUE INDEX "uk_especialidades_nome" ON "especialidades"("nome");

-- CreateIndex
CREATE INDEX "idx_especialidades_ativo" ON "especialidades"("ativo");

-- CreateIndex
CREATE INDEX "idx_especialidades_nome" ON "especialidades"("nome");

-- CreateIndex
CREATE INDEX "flyway_schema_history_s_idx" ON "flyway_schema_history"("success");

-- CreateIndex
CREATE INDEX "idx_historicos_agendamento" ON "historicos_agendamento"("agendamento_id", "alterado_em");

-- CreateIndex
CREATE UNIQUE INDEX "uk_itens_receita_ordem" ON "itens_receita"("receita_id", "ordem");

-- CreateIndex
CREATE UNIQUE INDEX "uk_medicos_usuario" ON "medicos"("usuario_id");

-- CreateIndex
CREATE INDEX "idx_medicos_ativo" ON "medicos"("ativo");

-- CreateIndex
CREATE INDEX "idx_medicos_crm" ON "medicos"("crm_numero", "crm_uf");

-- CreateIndex
CREATE INDEX "idx_medicos_nome" ON "medicos"("nome_completo");

-- CreateIndex
CREATE UNIQUE INDEX "uk_medicos_crm" ON "medicos"("crm_numero", "crm_uf");

-- CreateIndex
CREATE UNIQUE INDEX "uk_medicos_especialidade_principal" ON "medicos_especialidades"("medico_id") WHERE (principal = true);

-- CreateIndex
CREATE UNIQUE INDEX "uk_pacientes_cpf" ON "pacientes"("cpf");

-- CreateIndex
CREATE INDEX "idx_pacientes_ativo" ON "pacientes"("ativo");

-- CreateIndex
CREATE INDEX "idx_pacientes_cpf" ON "pacientes"("cpf");

-- CreateIndex
CREATE INDEX "idx_pacientes_nome" ON "pacientes"("nome_completo");

-- CreateIndex
CREATE INDEX "idx_pacientes_telefone" ON "pacientes"("telefone");

-- CreateIndex
CREATE UNIQUE INDEX "uk_prontuarios_paciente" ON "prontuarios"("paciente_id");

-- CreateIndex
CREATE INDEX "idx_receitas_consulta" ON "receitas"("consulta_id");

-- CreateIndex
CREATE UNIQUE INDEX "uk_refresh_tokens_token_hash" ON "refresh_tokens"("token_hash");

-- CreateIndex
CREATE INDEX "idx_refresh_tokens_expira_em" ON "refresh_tokens"("expira_em");

-- CreateIndex
CREATE INDEX "idx_refresh_tokens_usuario" ON "refresh_tokens"("usuario_id");

-- CreateIndex
CREATE INDEX "idx_refresh_tokens_validos" ON "refresh_tokens"("usuario_id", "expira_em") WHERE (revogado_em IS NULL);

-- CreateIndex
CREATE UNIQUE INDEX "uk_usuarios_email" ON "usuarios"("email");

-- CreateIndex
CREATE INDEX "idx_usuarios_ativo" ON "usuarios"("ativo");

-- CreateIndex
CREATE INDEX "idx_usuarios_email" ON "usuarios"("email");

-- CreateIndex
CREATE INDEX "idx_usuarios_perfil" ON "usuarios"("perfil");

-- AddForeignKey
ALTER TABLE "agendamentos" ADD CONSTRAINT "fk_agendamentos_especialidade" FOREIGN KEY ("especialidade_id") REFERENCES "especialidades"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "agendamentos" ADD CONSTRAINT "fk_agendamentos_medico" FOREIGN KEY ("medico_id") REFERENCES "medicos"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "agendamentos" ADD CONSTRAINT "fk_agendamentos_origem" FOREIGN KEY ("agendamento_origem_id") REFERENCES "agendamentos"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "agendamentos" ADD CONSTRAINT "fk_agendamentos_paciente" FOREIGN KEY ("paciente_id") REFERENCES "pacientes"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "agendas_medicas" ADD CONSTRAINT "fk_agendas_medicas_medico" FOREIGN KEY ("medico_id") REFERENCES "medicos"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "alergias" ADD CONSTRAINT "fk_alergias_prontuario" FOREIGN KEY ("prontuario_id") REFERENCES "prontuarios"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "atestados" ADD CONSTRAINT "fk_atestados_consulta" FOREIGN KEY ("consulta_id") REFERENCES "consultas"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "atestados" ADD CONSTRAINT "fk_atestados_medico" FOREIGN KEY ("medico_id") REFERENCES "medicos"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "atestados" ADD CONSTRAINT "fk_atestados_paciente" FOREIGN KEY ("paciente_id") REFERENCES "pacientes"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "auditorias" ADD CONSTRAINT "fk_auditorias_usuario" FOREIGN KEY ("usuario_id") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "bloqueios_agenda" ADD CONSTRAINT "fk_bloqueios_agenda_medico" FOREIGN KEY ("medico_id") REFERENCES "medicos"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "consultas" ADD CONSTRAINT "fk_consultas_agendamento" FOREIGN KEY ("agendamento_id") REFERENCES "agendamentos"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "consultas" ADD CONSTRAINT "fk_consultas_medico" FOREIGN KEY ("medico_id") REFERENCES "medicos"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "consultas" ADD CONSTRAINT "fk_consultas_paciente" FOREIGN KEY ("paciente_id") REFERENCES "pacientes"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "historicos_agendamento" ADD CONSTRAINT "fk_historicos_agendamento" FOREIGN KEY ("agendamento_id") REFERENCES "agendamentos"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "itens_receita" ADD CONSTRAINT "fk_itens_receita_receita" FOREIGN KEY ("receita_id") REFERENCES "receitas"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "medicos" ADD CONSTRAINT "fk_medicos_usuario" FOREIGN KEY ("usuario_id") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "medicos_especialidades" ADD CONSTRAINT "fk_medicos_especialidades_especialidade" FOREIGN KEY ("especialidade_id") REFERENCES "especialidades"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "medicos_especialidades" ADD CONSTRAINT "fk_medicos_especialidades_medico" FOREIGN KEY ("medico_id") REFERENCES "medicos"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "prontuarios" ADD CONSTRAINT "fk_prontuarios_paciente" FOREIGN KEY ("paciente_id") REFERENCES "pacientes"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "receitas" ADD CONSTRAINT "fk_receitas_consulta" FOREIGN KEY ("consulta_id") REFERENCES "consultas"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "receitas" ADD CONSTRAINT "fk_receitas_medico" FOREIGN KEY ("medico_id") REFERENCES "medicos"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "receitas" ADD CONSTRAINT "fk_receitas_paciente" FOREIGN KEY ("paciente_id") REFERENCES "pacientes"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE "refresh_tokens" ADD CONSTRAINT "fk_refresh_tokens_usuario" FOREIGN KEY ("usuario_id") REFERENCES "usuarios"("id") ON DELETE RESTRICT ON UPDATE NO ACTION;

