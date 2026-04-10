<template>
  <div class="about-view">
    <div class="about-card">
      <h1>🌍 {{ t('about.title') }}</h1>

      <section class="about-section">
        <h2>Benvingut al Monitor Global de Conflictes</h2>
        <p>
          Una plataforma moderna i intuïtiva per monitoritzar i analitzar conflictes globals en temps real.
          Accedeix a informació detallada sobre conflictes actius, les nacions implicades, les faccions
          i els events més recents.
        </p>
      </section>

      <section class="about-section">
        <h2>🚀 Característiques</h2>
        <ul>
          <li><strong>Llistat de Conflictes:</strong> Visualitza tots els conflictes amb estat actualitzat i informació completa.</li>
          <li><strong>Detall de Conflictes:</strong> Accedeix a informació jerarquitzada sobre cada conflicte.</li>
          <li><strong>Faccions i Events:</strong> Explora les faccions implicades i els events en cronologia.</li>
          <li><strong>Cerca en Temps Real:</strong> Filtra conflictes mentre escrius.</li>
          <li><strong>Banderes Automàtiques:</strong> Mostra banderes dels Països implicats.</li>
          <li><strong>Multidioma:</strong> Soporta Català i Anglès.</li>
        </ul>
      </section>

      <section class="about-section">
        <h2>📚 Tecnologia</h2>
        <div class="tech-stack">
          <div class="tech-item">
            <strong>Frontend:</strong>
            <p>Vue 3, Vue Router, Pinia Store, Vite</p>
          </div>
          <div class="tech-item">
            <strong>Backend:</strong>
            <p>Spring Boot, Java, REST API</p>
          </div>
          <div class="tech-item">
            <strong>Icones & Banderes:</strong>
            <p>Flag Icons (CDN)</p>
          </div>
        </div>
      </section>

      <section class="about-section">
        <h2>📋 Requisits Tècnics Implementats</h2>
        <div class="requirements">
          <h3>✅ Vue Core</h3>
          <ul>
            <li><strong>v-model:</strong> Captura de dades en formularis de cerca i creació.</li>
            <li><strong>v-bind:</strong> Binding dinàmic de classes, atributs i imatges.</li>
            <li><strong>v-for:</strong> Renderització de listes de conflictes i períodes.</li>
            <li><strong>v-if:</strong> Gestió de states (loading, error, empty).</li>
          </ul>

          <h3>✅ Comunicació entre Components</h3>
          <ul>
            <li><strong>Props:</strong> Component ConflictCard rep dades de conflicte.</li>
            <li><strong>Emits:</strong> Events d'eliminar comunicats al pare.</li>
          </ul>

          <h3>✅ Composables & Computed</h3>
          <ul>
            <li><strong>Computed Properties:</strong> Filtre de cerca en temps real, estadístiques.</li>
            <li><strong>Rutes Dinàmiques:</strong> /conflicts/:id per veure detalls.</li>
          </ul>

          <h3>✅ Gestió d'Estat</h3>
          <ul>
            <li><strong>Pinia Store:</strong> Store per a conflictes i és</li>
            <li><strong>Slots:</strong> Component CountryCard usa slots per contingut flexible.</li>
          </ul>

          <h3>✨ Bonus Implementat</h3>
          <ul>
            <li>🚩 Banderes d'països automàtiques (Country Flags API).</li>
            <li>🌐 Multidioma (Català/Anglès).</li>
            <li>💾 Persistència d'idioma en localStorage.</li>
            <li>📱 Design responsive.</li>
          </ul>
        </div>
      </section>

      <section class="about-section">
        <h2>👨‍💻 Desenvolupador</h2>
        <p>Creat com a pràctica educativa de Vue 3 i REST APIs.</p>
      </section>
    </div>
  </div>
</template>

<script setup>
import { useI18n } from '../i18n'

const { t } = useI18n()
</script>

<style scoped>
.about-view {
  width: 100%;
}

.about-card {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  color: #333;
}

.about-card h1 {
  font-size: 2.5rem;
  margin-top: 0;
  color: #667eea;
  border-bottom: 3px solid #667eea;
  padding-bottom: 1rem;
}

.about-section {
  margin-bottom: 2.5rem;
}

.about-section h2 {
  font-size: 1.5rem;
  color: #333;
  border-bottom: 2px solid #ddd;
  padding-bottom: 0.75rem;
  margin-bottom: 1rem;
}

.about-section h3 {
  color: #667eea;
  margin-top: 1.5rem;
  margin-bottom: 0.75rem;
}

.about-section p {
  line-height: 1.6;
  color: #666;
}

.about-section ul {
  list-style: none;
  padding: 0;
}

.about-section li {
  padding: 0.5rem 0 0.5rem 1.5rem;
  position: relative;
  color: #666;
  line-height: 1.6;
}

.about-section li::before {
  content: '→';
  position: absolute;
  left: 0;
  color: #667eea;
  font-weight: bold;
}

.tech-stack {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 1rem;
}

.tech-item {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
  border-left: 3px solid #667eea;
}

.tech-item strong {
  color: #333;
  display: block;
  margin-bottom: 0.5rem;
}

.tech-item p {
  margin: 0;
  color: #666;
  font-size: 0.95rem;
}

.requirements {
  background: #f8f9fa;
  padding: 1.5rem;
  border-radius: 8px;
  border-left: 4px solid #667eea;
}

.requirements h3 {
  margin-top: 0;
  padding-top: 0;
  border-top: 1px solid #ddd;
}

.requirements h3:first-child {
  margin-top: 0;
  border-top: none;
}

.requirements ul {
  margin: 0.75rem 0 1rem 0;
  padding-left: 1.5rem;
}

.requirements li {
  padding: 0.25rem 0;
}

@media (max-width: 768px) {
  .about-card {
    padding: 1rem;
  }

  .about-card h1 {
    font-size: 2rem;
  }

  .about-section h2 {
    font-size: 1.3rem;
  }

  .tech-stack {
    grid-template-columns: 1fr;
  }
}
</style>
