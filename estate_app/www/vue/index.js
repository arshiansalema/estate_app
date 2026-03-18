const app = Vue.createApp({
    delimiters: ['[%', '%]'],

    data() {
        return {
            properties: [],

            name: "",
            property_name: "",
            property_type: "",
            image: "",
            address: "",
            city: ""
        }
    },

    methods: {

        async getProperty(){
            let res = await $.ajax({
                url: "/api/method/estate_app.www.vue.index.get_properties",
                type: "GET"
            })
            this.properties = res.message
        },

        getRandomProperty(){

            let property = this.properties[Math.floor(Math.random() * this.properties.length)]

            console.log(property)

            this.name = property.name
            this.property_name = property.property_name
            this.property_type = property.property_type
            this.image = property.image
            this.address = property.address
            this.city = property.city
        }
    },

    mounted(){
        this.getProperty()
    }
})

app.mount("#app")