<script setup>
import iconJs from '/src/components/icons/js.svg';
import iconPython from '/src/components/icons/python.svg';
import iconJava from '/src/components/icons/java.svg';
import iconSql from '/src/components/icons/sql.svg';
import iconVue from '/src/components/icons/vue.svg';
import iconNode from '/src/components/icons/node.svg';
import iconGit from '/src/components/icons/git.svg';
import iconDocker from '/src/components/icons/docker.svg';
import iconPostgres from '/src/components/icons/postgres.svg';
import iconMysql from '/src/components/icons/mysql.svg';
import iconArg from '/src/components/icons/arg.svg';
import iconUsa from '/src/components/icons/eeuu.svg';
import iconAws from '/src/components/icons/aws.svg';
import iconAzure from '/src/components/icons/azure.svg';
import iconGcp from '/src/components/icons/gcp.svg';
import iconLinux from '/src/components/icons/linux.svg';
import iconK8s from '/src/components/icons/kubernetes.svg';
import iconTerraform from '/src/components/icons/terraform.svg';
import iconBash from '/src/components/icons/bash.svg';
import iconN8n from '/src/components/icons/n8n.svg';
import iconPowershell from '/src/components/icons/powershell.svg';

import { ref } from 'vue';

// Niveles: Uso profesional (en el trabajo), Intermedio, En proyectos propios y Básico; en geociencia,
// el rol (Soporte L1/L2). Grupos de infraestructura primero, que es el perfil.
const habilidades = ref([
  {
    id: 1, nombre: 'Cloud', habilidades: [
      { id: 1, nombre: 'AWS (EC2, instancias GPU)', nivel: 'Uso profesional', icono: iconAws },
      { id: 2, nombre: 'Microsoft Azure (VMs, VDIs)', nivel: 'Uso profesional', icono: iconAzure },
      { id: 3, nombre: 'Google Cloud Platform', nivel: 'Básico', icono: iconGcp },
    ],
  },
  {
    id: 2, nombre: 'Infraestructura y sistemas', habilidades: [
      { id: 1, nombre: 'Linux (Red Hat, Debian)', nivel: 'Uso profesional', icono: iconLinux },
      { id: 2, nombre: 'Windows Server 2016 / 2022', nivel: 'Uso profesional', icono: null },
      { id: 3, nombre: 'Administración de sistemas', nivel: 'Uso profesional', icono: null },
      { id: 4, nombre: 'RDP / VNC / Citrix', nivel: 'Uso profesional', icono: null },
    ],
  },
  {
    id: 3, nombre: 'Contenedores y automatización', habilidades: [
      { id: 1, nombre: 'Docker', nivel: 'Intermedio', icono: iconDocker },
      { id: 2, nombre: 'Kubernetes', nivel: 'Básico', icono: iconK8s },
      { id: 3, nombre: 'Bash scripting', nivel: 'Intermedio', icono: iconBash },
      { id: 4, nombre: 'PowerShell', nivel: 'Uso profesional', icono: iconPowershell },
      { id: 5, nombre: 'n8n', nivel: 'Intermedio', icono: iconN8n },
    ],
  },
  {
    id: 4, nombre: 'IaC, CI/CD y observabilidad', habilidades: [
      { id: 1, nombre: 'Git', nivel: 'Intermedio', icono: iconGit },
      { id: 2, nombre: 'GitHub Actions', nivel: 'En proyectos propios', icono: null },
      { id: 3, nombre: 'Terraform', nivel: 'En proyectos propios', icono: iconTerraform },
      { id: 4, nombre: 'Prometheus + Grafana', nivel: 'En proyectos propios', icono: null },
    ],
  },
  {
    id: 6, nombre: 'Soporte y gestión del servicio', habilidades: [
      { id: 1, nombre: 'ServiceNow', nivel: 'Uso profesional', icono: null },
      { id: 2, nombre: 'Jira / InVgate / Redmine', nivel: 'Uso profesional', icono: null },
      { id: 3, nombre: 'SLA / gestión de incidencias', nivel: 'Uso profesional', icono: null },
      { id: 4, nombre: 'Homologación de aplicaciones', nivel: 'Uso profesional', icono: null },
      { id: 5, nombre: 'Documentación y base de conocimiento', nivel: 'Uso profesional', icono: null },
    ],
  },
  {
    id: 5, nombre: 'Lenguajes y datos', habilidades: [
      { id: 1, nombre: 'Python', nivel: 'Intermedio', icono: iconPython },
      { id: 9, nombre: 'FastAPI', nivel: 'En proyectos propios', icono: null },
      { id: 2, nombre: 'SQL', nivel: 'Intermedio', icono: iconSql },
      { id: 3, nombre: 'JavaScript', nivel: 'Básico', icono: iconJs },
      { id: 4, nombre: 'Java', nivel: 'Básico', icono: iconJava },
      { id: 5, nombre: 'Vue.js', nivel: 'Intermedio', icono: iconVue },
      { id: 6, nombre: 'Node.js', nivel: 'Básico', icono: iconNode },
      { id: 7, nombre: 'PostgreSQL', nivel: 'Intermedio', icono: iconPostgres },
      { id: 8, nombre: 'MySQL', nivel: 'Intermedio', icono: iconMysql },
    ],
  },
  {
    id: 8, nombre: 'Aplicaciones de geociencia', habilidades: [
      { id: 1, nombre: 'Petrel y suite SLB (Studio, Ocean, Visage, Intersect)', nivel: 'Soporte L1/L2', icono: null },
      { id: 2, nombre: 'tNavigator', nivel: 'Soporte L1/L2', icono: null },
      { id: 3, nombre: 'CMG', nivel: 'Soporte L1/L2', icono: null },
      { id: 4, nombre: 'Paradigm / Geolog', nivel: 'Soporte L1/L2', icono: null },
      { id: 5, nombre: 'Sahara / QGIS', nivel: 'Soporte L1/L2', icono: null },
    ],
  },
  {
    id: 7, nombre: 'Idiomas', habilidades: [
      { id: 1, nombre: 'Español', nivel: 'Nativo', icono: iconArg },
      { id: 2, nombre: 'Inglés', nivel: 'B2 (lectura y comunicación)', icono: iconUsa },
    ],
  },
]);
</script>

<template>
  <div class="skills-contenedor">
    <div v-for="(habilidad, i) in habilidades" :key="habilidad.id" v-aparecer="{ efecto: 'subir', retraso: (i % 2) * 120 }" class="skills-categoria">
      <h3>{{ habilidad.nombre }}</h3>
      <ul class="skills">
        <li v-for="skill in habilidad.habilidades" :key="skill.id" class="skill">
          <img v-if="skill.icono" :src="skill.icono" :alt="skill.nombre">
          <span>{{ skill.nombre }}: {{ skill.nivel }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.skills-contenedor {
  padding: 2rem;
  background: var(--hoja-degrade);
}

.skills-categoria {
  margin-bottom: 20px;
}

.skills-categoria h3 {
  display: flex;
  justify-content: left;
  margin-bottom: 10px;
  font-size: 1.5em;
  color: aliceblue;
  font-weight: bold;
  /* Separa el título del degradé, que en la esquina superior es casi blanco. */
  text-shadow: 0 1px 3px rgba(2, 21, 38, 0.85);
}

.skills {
  display: flex;
  justify-content: space-evenly;
  flex-wrap: wrap;
  gap: 20px;
}

.skill {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  background-color: var(--hoja-tarjeta);
  padding: 0.3em 0.6em;
  border-radius: 8px;
  box-shadow: 0px 4px 12px var(--hoja-resalte);
  flex: 1 1 200px;
  max-width: 280px;
}

.skill:hover {
  background-color: var(--hoja-resalte);
}

.skill img {
  width: 35px;
  height: 35px;
  padding: 3px;
  border-radius: 6px;
  background: var(--hoja-icono-fondo);
}

.skill span {
  font-size: 0.95em;
  color: var(--hoja-tarjeta-titulo);
}

@media (max-width: 768px) {
  .skills-categoria h3 {
    justify-content: center;
  }

  .skill {
    justify-content: center;
  }
}
</style>
