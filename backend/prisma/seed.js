"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var client_1 = require("@prisma/client");
var bcrypt = require("bcryptjs");
var prisma = new client_1.PrismaClient();
function main() {
    return __awaiter(this, void 0, void 0, function () {
        var hashedPassword;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, bcrypt.hash('newpassword', 10)];
                case 1:
                    hashedPassword = _a.sent();
                    return [4 /*yield*/, prisma.user.create({
                            data: {
                                email: 'newadmin@example.com',
                                password: hashedPassword,
                            },
                        })];
                case 2:
                    _a.sent();
                    return [4 /*yield*/, prisma.property.createMany({
                            data: [
                                {
                                    title: 'Departamento 101, Eugenio Gálvez 139',
                                    type: 'Venta',
                                    price: 45000,
                                    location: 'Urbanización Federico Villareal',
                                    city: 'Chiclayo',
                                    bedrooms: 1,
                                    bathrooms: 1,
                                    area: 51,
                                    mainImage: 'https://xpert-development.com/descargas/kaluconstruye/SF1-101/SF1-101-Foto1.jpeg',
                                    images: 'https://xpert-development.com/descargas/kaluconstruye/SF1-101/SF1-101-Foto1.jpeg,https://xpert-development.com/descargas/kaluconstruye/SF1-101/SF1-101-Foto2.jpeg,https://xpert-development.com/descargas/kaluconstruye/SF1-101/SF1-101-Foto3.jpeg,https://xpert-development.com/descargas/kaluconstruye/SF1-101/SF1-101-Foto4.jpeg,https://xpert-development.com/descargas/kaluconstruye/SF1-101/SF1-101-Foto5.jpeg',
                                    description: 'Moderno flat de lujo de 51 m² en el prestigioso Edificio Sagrada Familia 1. Ubicado en el primer piso con acceso directo desde la calle, es una excelente opción tanto para vivienda como para uso comercial u oficina privada en una de las zonas más exclusivas y consolidadas de Chiclayo.',
                                    featured: true,
                                    apartmentFeatures: 'Sala-comedor estilo americano con diseño abierto,1 habitación principal con baño privado,Ventilación natural en ambos frentes,Vista panorámica de 360°,Iluminación LED integrada,Lavandería con tendal en el último nivel',
                                    buildingFeatures: 'Lobby amoblado en el primer piso,Ascensor moderno con acceso a todos los niveles,Ubicación frente a parque con áreas verdes,Estacionamientos públicos cercanos para más de 200 vehículos',
                                },
                                {
                                    title: 'Departamento Dúplex 302, Soto Martínez 108',
                                    type: 'Venta',
                                    price: 110000,
                                    location: 'Urbanización Federico Villareal',
                                    city: 'Chiclayo',
                                    bedrooms: 4,
                                    bathrooms: 3,
                                    area: 106,
                                    mainImage: 'https://xpert-development.com/descargas/kaluconstruye/SF2-302/SF2-302-Foto1.png',
                                    images: 'https://xpert-development.com/descargas/kaluconstruye/SF2-302/SF2-302-Foto1.png,https://xpert-development.com/descargas/kaluconstruye/SF2-302/SF2-302-Foto2.png,https://xpert-development.com/descargas/kaluconstruye/SF2-302/SF2-302-Foto3.png,https://xpert-development.com/descargas/kaluconstruye/SF2-302/SF2-302-Foto4.png,https://xpert-development.com/descargas/kaluconstruye/SF2-302/SF2-302-Foto5.png,https://xpert-development.com/descargas/kaluconstruye/SF2-302/SF2-302-Foto6.png',
                                    description: 'Exclusivo flat dúplex de 106 m² en el Edificio Sagrada Familia 2. Ocupa el tercer y cuarto piso, ofreciendo una distribución ideal para familias que valoran el confort, el diseño y la funcionalidad en una zona de constante crecimiento en Chiclayo.',
                                    featured: true,
                                    apartmentFeatures: 'Sala-comedor y cocina estilo americano,4 habitaciones en total (1 principal con baño, 3 secundarias con baño compartido),Ventilación natural en ambos frentes,Vista panorámica de 360°,Iluminación LED integrada,Baño de visitas en el primer nivel,Lavandería con tendal en el último nivel',
                                    buildingFeatures: 'Lobby amoblado en el primer piso,Ascensor moderno con acceso a todos los niveles,Ubicación dentro de un parque, rodeado de áreas verdes,Techos decorativos con iluminación LED,Estacionamientos públicos cercanos',
                                },
                            ],
                        })];
                case 3:
                    _a.sent();
                    return [4 /*yield*/, prisma.testimonial.createMany({
                            data: [
                                {
                                    quote: "Kaluconstruye hizo que la compra de nuestra primera casa fuera una experiencia increíblemente sencilla. ¡Totalmente recomendados!",
                                    author: "Ana García",
                                    location: "Chiclayo, Perú",
                                },
                                {
                                    quote: "El equipo de Kaluconstruye es muy profesional y atento. Encontraron la propiedad perfecta para mi negocio en tiempo récord.",
                                    author: "Carlos Rodríguez",
                                    location: "Lima, Perú",
                                },
                                {
                                    quote: "Excelente servicio al cliente y una gran variedad de propiedades. Estoy muy feliz con mi nueva inversión.",
                                    author: "María Fernanda",
                                    location: "Trujillo, Perú",
                                },
                            ],
                        })];
                case 4:
                    _a.sent();
                    console.log('Database seeded successfully');
                    return [2 /*return*/];
            }
        });
    });
}
main()
    .catch(function (e) {
    console.error(e);
    process.exit(1);
})
    .finally(function () { return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
        switch (_a.label) {
            case 0: return [4 /*yield*/, prisma.$disconnect()];
            case 1:
                _a.sent();
                return [2 /*return*/];
        }
    });
}); });
