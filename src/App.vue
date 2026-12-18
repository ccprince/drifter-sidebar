<script setup lang="ts">
import AppBar from './components/AppBar.vue'
import EventGenerator from './components/EventGenerator.vue'
import TablesSection from './components/TablesSection.vue'
import PointsOfInterest from './components/PointsOfInterest.vue'
import WeaponsSection from './components/WeaponsSection.vue'
import EquipmentSection from './components/EquipmentSection.vue'
</script>

<template>
  <div class="app-layout">
    <AppBar />
    <main class="app-main">
      <EventGenerator />
      <TablesSection />
      <PointsOfInterest />
      <WeaponsSection />
      <EquipmentSection />
    </main>
  </div>
</template>

<style scoped>
.app-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}
</style>
