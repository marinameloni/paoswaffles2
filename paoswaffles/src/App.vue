<script setup>
import GateauSemaine from './GateauSemaine.vue';
import Commande from './Commande.vue';
import Commandes from './Commandes.vue';
</script>

<template>
  <div class="container mx-auto px-4 py-8">
      <h1 class="text-xl text-center mb-6 text-pink-400 mx-40">
         <img src="../public/waffleimg.png" alt="Pao's waffles" class="mx-auto" style="width:75%;margin-top:-50px;margin-bottom: -50px;"/>
      </h1>
    <p class="font-rainbow text-xl text-center mb-4 text-pink-500">
      Patisseries et gateaux disponibles cette semaine:
    </p>
    <Commande />
  <Commandes />
    <p class="text-center mt-6">
      Pour rappel, le paiement peut se faire en liquide ou par Wero/revolut. Demandez moi mon numéro par DM dans ce cas! :)
    </p>
  </div>
</template>

<style scoped></style>
