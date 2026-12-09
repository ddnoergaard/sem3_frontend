import NavBar from "./Components/NavBar.js";

const baseURL =
  "https://sem3-backend-ghgzb0d0cec4hwfx.norwayeast-01.azurewebsites.net/api/Car";

const app = Vue.createApp({
  data() {
    return {
      cars: [],
      searchLicensePlate: "",
      searchMake: "",
      searchModel: "",
    };
  },

  // Henter parkeringspladser når siden åbnes, og derefter hvert 5. sekund
  mounted() {
    this.getAllCars();
    setInterval(this.getAllCars, 1000);
  },

  methods: {
    // GET ALL
    async getAllCars() {
      try {
        const response = await axios.get(baseURL);
        console.log(response.data);
        this.cars = response.data;
      } catch (ex) {
        alert(ex.message);
      }
    },
    getMostPopular(field) {
      const counts = {};

      for (var car of this.cars) {
        const value = car[field];
        if (value) {
          if (!counts[value]) {
            counts[value] = 0;
          }
          counts[value]++;
        }
      }

      let mostPopular = "—";
      let highestCount = 0;
      for (var value in counts) {
        if (counts[value] > highestCount) {
          mostPopular = value;
          highestCount = counts[value];
        }
      }
      return mostPopular;
    },
    formatCell(value, field) {
      if (field === "timeDeparted" && value === null) {
        return "Aktiv";
      }
      if (value === null) {
        return "—";
      }
      if (field === "timeArrived" || field === "timeDeparted") {
        const date = new Date(value);
        if (!Number.isNaN(date.getTime())) {
          return date.toLocaleString("da-DK", {
            timeZone: "Europe/Copenhagen",
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
          });
        }
      }
      return value;
    },
    formatField(field) {
      switch (field) {
        case "id":
          return "ID";
        case "licensePlate":
          return "Nummerplade";
        case "timeArrived":
          return "Ankomsttid";
        case "timeDeparted":
          return "Afgangstid";
        case "make":
          return "Mærke";
        case "model":
          return "Model";
        default:
          return field;
      }
    },
  },
  computed: {
    activeSessions() {
      let active = 0;
      for (var car of this.cars) {
        if (car.timeDeparted === null) {
          active++;
        }
      }
      return active;
    },
    carFields() {
      return this.cars.length > 0 ? Object.keys(this.cars[0]) : [];
    },
    filteredCars() {
      let filteredCars = [];

      for (var car of this.cars) {
        const licensePlate = (car.licensePlate || "").toLowerCase();
        const make = (car.make || "").toLowerCase();
        const model = (car.model || "").toLowerCase();

        if (
          licensePlate.includes(this.searchLicensePlate.toLowerCase()) &&
          make.includes(this.searchMake.toLowerCase()) &&
          model.includes(this.searchModel.toLowerCase())
        ) {
          filteredCars.push(car);
        }
      }

      return filteredCars;
    },
    popularMake() {
      return this.getMostPopular("make");
    },
    popularModel() {
      return this.getMostPopular("model");
    },
  },
});

app.component("nav-bar", NavBar);
app.mount("#app");
