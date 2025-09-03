// Base de datos
db = db.getSiblingDB("MillionDb");

const images = [
  "https://multimedia.metrocuadrado.com/19474-M5839911/19474-M5839911_21_x.jpg",
  "https://multimedia.metrocuadrado.com/17073-M5738157/17073-M5738157_1_x.jpg",
  "https://img.properati.com/eyJidWNrZXQiOiJwcmQtbGlmdWxsY29ubmVjdC1iYWNrZW5kLWIyYi1pbWFnZXMiLCJrZXkiOiJpbmdlc3Rlci8wMThmNGNhMS00MWI4LTc1MTgtYjc1MC02MDQyMmFkOWFmMGUvYjU3OGQwMzFhODQyYzIzMDg1ZDM0MjI3NDJhMGU2Yzg5Yzg1OTI0MDY4YzlmNzA4NTY4ZmJjMTNlYzU4Yzk3ZS5qcGVnIiwiYnJhbmQiOiJwcm9wZXJhdGkiLCJlZGl0cyI6eyJyb3RhdGUiOm51bGwsInJlc2l6ZSI6eyJ3aWR0aCI6MzIwLCJoZWlnaHQiOjI0MCwiZml0IjoiY292ZXIifX19",
  "https://www.360agenciainmobiliaria.com/inmuebles/20201021011006_Apocentos-.jpg",
  "https://www.espaciourbano.com/fotosA/1463978_1.jpg"
];

function getRandomImage() {
  return images[Math.floor(Math.random() * images.length)];
}

// ------------------ OWNERS ------------------
db.owners.insertMany([
    {
        _id: ObjectId(),
        name: "John Doe",
        address: "123 Main St",
        photo: null,
        birthday: ISODate("1980-05-15T00:00:00Z"),
        properties: []
    },
    {
        _id: ObjectId(),
        name: "Jane Smith",
        address: "456 Oak Ave",
        photo: null,
        birthday: ISODate("1990-08-20T00:00:00Z"),
        properties: []
    },
    {
        _id: ObjectId(),
        name: "Alice Johnson",
        address: "789 Pine Rd",
        photo: null,
        birthday: ISODate("1985-03-10T00:00:00Z"),
        properties: []
    }
]);

// ------------------ PROPERTIES ------------------
const owners = db.owners.find().toArray();

if (owners.length === 0) {
    print("No se encontraron owners. Inserta owners primero.");
    throw "No owners";
}

// Función para generar precios aleatorios
function randomPrice(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

// Función para generar años aleatorios
function randomYear(start, end) {
    return Math.floor(Math.random() * (end - start + 1) + start);
}

// Crear 50 propiedades
const properties = [];
for (let i = 1; i <= 50; i++) {
    // Elegir un owner al azar
    const owner = owners[Math.floor(Math.random() * owners.length)];

    properties.push({
        _id: ObjectId(),
        name: `Propiedad ${i}`,
        address: `Calle ${i} #${Math.floor(Math.random() * 1000)}`,
        price: randomPrice(50000, 500000),
        codeInternal: `PROP-${1000 + i}`,
        year: randomYear(1990, 2025),
        image: getRandomImage(),
        ownerId: owner._id
    });
}

// Insertar en la colección
db.properties.insertMany(properties);

// Actualizar cada owner para incluir sus propiedades
const allProperties = db.properties.find().toArray();

owners.forEach(owner => {
    const props = allProperties.filter(p => p.ownerId.toString() === owner._id.toString());
    db.owners.updateOne(
        { _id: owner._id },
        { $set: { properties: props } }
    );
});

// ------------------ USERS ------------------
// Contraseña por defecto: "Password123!"
// Hash generado con BCrypt
const bcryptHash = "$2a$11$zMWNk24iuA1aHCJlvVjL3eE6sbf95SPpjUwHa/xHNjs/cJPWYCoim";

db.users.insertMany([
    {
        _id: ObjectId(),
        nombre: "Admin User",
        email: "admin@example.com",
        passwordHash: bcryptHash
    },
    {
        _id: ObjectId(),
        nombre: "Normal User",
        email: "user@example.com",
        passwordHash: bcryptHash
    },
    {
        _id: ObjectId(),
        nombre: "Alice User",
        email: "alice@example.com",
        passwordHash: bcryptHash
    }
]);
