import NavBar from "./Components/NavBar.js";

const baseURL =
  "https://sem3-backend-ghgzb0d0cec4hwfx.norwayeast-01.azurewebsites.net/api/ParkingSpot";

const app = Vue.createApp({
  data() {
    return {
      parkeringspladser: [],
      spotAColor: null,
      spotBColor: null,
      spotCColor: null,
      spotDColor: null,
    };
  },

  // Henter parkeringspladser når siden åbnes, og derefter hvert 5. sekund
  mounted() {
    this.getAllParkingSpots();
    setInterval(this.getAllParkingSpots, 1000);
  },

  methods: {
    // GET ALL
    async getAllParkingSpots() {
      try {
        const response = await axios.get(baseURL);
        console.log("test");
        this.parkeringspladser = response.data;
        this.calculateSpotColor();
      } catch (ex) {
        alert(ex.message);
      }
    },
    calculateSpotColor() {
      for (var p of this.parkeringspladser) {
        console.log("test");
        switch (p.zone) {
          case "A":
            if (p.availableSpots / p.capacity > 0.95) {
              this.spotAColor = "green";
              break;
            } else if (p.availableSpots / p.capacity >= 0.5) {
              this.spotAColor = "yellow";
              break;
            }
            this.spotAColor = "red";
            break;
          case "B":
            if (p.availableSpots / p.capacity > 0.95) {
              this.spotBColor = "green";
              break;
            } else if (p.availableSpots / p.capacity >= 0.5) {
              this.spotBColor = "yellow";
              break;
            }
            this.spotBColor = "red";
            break;
          case "C":
            if (p.availableSpots / p.capacity > 0.95) {
              this.spotCColor = "green";
              break;
            } else if (p.availableSpots / p.capacity >= 0.5) {
              this.spotCColor = "yellow";
              break;
            }
            this.spotCColor = "red";
            break;
          case "D": {
            if (p.availableSpots / p.capacity > 0.95) {
              this.spotDColor = "green";
              break;
            } else if (p.availableSpots / p.capacity >= 0.5) {
              this.spotDColor = "yellow";
              break;
            }
            this.spotDColor = "red";
            break;
          }
        }
      }
    },
  },

  computed: {
    recommendedParking() {
      let best = null;
      for (var p of this.parkeringspladser) {
        if (
          !best ||
          p.availableSpots / p.capacity > best.availableSpots / best.capacity
        ) {
          best = p;
        }
      }
      return best;
    },
  },
});

app.component("nav-bar", NavBar);
app.mount("#app");
