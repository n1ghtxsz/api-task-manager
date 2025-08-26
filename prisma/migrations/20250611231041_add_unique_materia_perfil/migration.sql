/*
  Warnings:

  - A unique constraint covering the columns `[nome,idPerfil]` on the table `Materia` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Materia_nome_idPerfil_key" ON "Materia"("nome", "idPerfil");
