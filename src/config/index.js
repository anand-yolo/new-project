const config = {
  apiEndpoints: {
    authLogin: {
      url: "/v1/auth/login",
      host: "AUTH",
    },
    validateOtp: {
      url: "/v1/auth/validate-otp",
      host: "AUTH",
    },
    getCentralService: {
      url: "/v1/inventory/get-central-service",
      host: "GDS",
    },
    downloadPassengerList: {
      url: "/v1/bookings/passenger-list",
      host: "GDS",
    },
    releaseBookedSeats: {
      url: "/v1/bookings/release-blocked-seats",
      host: "GDS",
    },
    downloadPassengerRTO: {
      url: "/v1/bookings/passenger-list-rto",
      host: "GDS",
    },
    agentFare: {
      url: "/v1/inventory/service_fares",
      host: "GDS",
    },
    bulkFare: {
      url: "/v1/pricing/pricess",
      host: "GDS",
    },
    getCity: {
      url: "/v1/inventory/service_fares",
      host: "SEARCH",
    },
    getServiceTemplate: {
      url: "/v1/inventory/service_templates_details",
      host: "GDS",
    },
    updateAgentFare: {
      url: "/v1/future/agent-flat-fare",
      host: "GDS",
    },
    getCurrentFare: {
      url: "/v1/future/agent-current-fare",
      host: "GDS",
    },
    updateCurrentFare: {
      url: "/v1/bookings/booking-entity/fixed-fare",
      host: "GDS",
    },
    getBus: {
      url: "/v1/bus/search",
      host: "SEARCH",
    },
    getLayOut: {
      url: "/v1/trips/trips",
      host: "GDS",
    },
    seatprice: {
      url: "/v1/pricing/prices",
      host: "GDS",
    },
    getGroundService: {
      url: "/v1/bus/city",
      host: "GDS",
    },
    getCity: {
      url: "/v1/bus/city",
      host: "SEARCH",
    },
    getGroundTrips: {
      url: "/v1/trips/ground-trips",
      host: "GDS",
    },
    getVehicle: {
      url: "/v1/inventory/get-ground-vehicle?search=:query",
      host: "GDS",
    },
    getComplaince: {
      url: "/v1/inventory/vehicle-compliance",
      host: "GDS",
    },
    busHold: {
      url: "/v1/trips/trip-loss/request",
      host: "GDS",
    },
    updatedTripHoldStatus: {
      url: "/v1/trips/trip-loss/update-status",
      host: "GDS",
    },
    getAllBusHold: {
      url: '/v1/trips/bus-activity-list',
      host: "GDS",
    },
    getBusHold: {
      url: '/v1/trips/bus-activity-list',
      host: "GDS",
    },
    getAllBusBreakDawon: {
      url: '/v1/trips/bus-activity-list',
      host: "GDS",
    },
    getFeederVehicle: {
      url: "/v1/inventory/get-feeder-vehicle?search=:query",
      host: "GDS",
    },
    addFeeder: {
      url: "/v1/trips/trips-feeder/",
      host: "GDS",
    },
    getFeederHops: {
      url: "/v1/trips/trips-hops/",
      host: "GDS",
    },
    getStaff: {
      url: "/v1/bus/opsStaff/g?name=:staffname",
      host: "SEARCH",
    },
    getDriver: {
      url: "/v1/bus/opsStaff/d",
      host: "SEARCH",
    },
    getCaptain: {
      url: "/v1/bus/opsStaff/c?name=:staffname",
      host: "SEARCH",
    },
    tripAssign: {
      url: "/v1/trips/ops-trips/:tripId",
      host: "GDS",
    },
    passengerList: {
      url: "/v1/trips/partner-pnr?trip_id=:tripId",
      host: "GDS",
    },
    serviceAssign: {
      url: "/v1/inventory/add-ground-ops",
      host: "GDS",
    },
    logout: {
      url: "/v1/auth/logout",
      host: "AUTH",
    }
  },
};

export default config;