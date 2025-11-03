// Main.ts
// Simulacion basica de un sistema de monitoreo de vehiculos inteligentes

// Enum definicion de los tipos de combustible
enum FuelType {
    Gasolina = "Gasolina",
    Diesel = "Diesel",
    Electrico = "Electrico"
}

// Interface estructura base de la informacion de un vehiculo
interface VehicleInfo {
    marca: string;
    modelo: string;
    año: number;
    tipoCombustible: FuelType;
}

// Clase Abstracta Modelo general de un vehiculo
abstract class Vehicle {
    protected info: VehicleInfo; // Guarda los datos basicos del vehiculo
    protected kilometers: number = 0; // Kilometraje inicializado en 0

    constructor(info: VehicleInfo) {
        this.info = info;
    }

    // Metodo abstracto no tiene implementacion aqui, solo la definicion 
    abstract start(): void;

    // Otro metodo abstracto que debera ser definido por las clases hijas
    abstract stop(): void;

    // Metodo concreto ya implementado simula conducir cierta distancia
    drive(distance: number): void {
        this.kilometers += distance;
        console.log(`El vehiculo ${this.info.marca} ${this.info.modelo} ha recorrido ${distance} km. Total: ${this.kilometers} km.`);
    }

    // Metodo para mostrar la informacion del vehiculo
    getInfo(): string {
        return `Marca: ${this.info.marca}, Modelo: ${this.info.modelo}, Año: ${this.info.año}, Combustible: ${this.info.tipoCombustible}`;
    }
}


// Clase car que herede de vehicle
class Car extends Vehicle {
    constructor(info: VehicleInfo) {
        super(info); // Llama al constructor de la clase  padre (vehicle)
    }

    start(): void {
        console.log(`El carro ${this.info.marca} ${this.info.modelo} ha sido encendido.`)
    }

    stop(): void {
        console.log(`El carro ${this.info.marca} ${this.info.modelo} ha sido apagado.`)
    }
}

// Clase Truck que hereda de Vehicle
class Truck extends Vehicle {
    constructor(info: VehicleInfo) {
        super(info);
    }

    start(): void {
        console.log(`El camion ${this.info.marca} ${this.info.modelo} ha arrancado.`);
    }

    stop(): void {
        console.log(`El camion ${this.info.marca} ${this.info.modelo} se ha detenido.`);
    }

    // Metodo adicional exclusivo de los camiones
    loadCargo(weight: number): void {
        console.log(`El camion ${this.info.marca} ${this.info.modelo} ha cargado ${weight} kg de carga.`);
    }
}


// Funcion auxiliar para simular espera con promesas 
function wait(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
}


// Funcion asincrona que simula un viaje 
async function simulateTrip(vehicle: Vehicle, distance: number, time: number): Promise<void> {
    console.log(`Iniciando el viaje del ${vehicle.getInfo()}`);
    vehicle.start();

    // Espera simulada por ejemplo, tiempo de viaje en milisegundos
    await wait(time);

    //Durante el viaje se registra la distancia recorrida
    vehicle.drive(distance);
    vehicle.stop();

    console.log(`El viaje con el ${vehicle.getInfo()} ha finalizado despues de recorrer ${distance} km.`)


    // Simulacion asincrona de viaje 
    async function simulateTrip(vehicle: Vehicle, distance: number, time: number): Promise<void> {
        console.log("Iniciando recorrido...");
        vehicle.start();

        // Espera simulada usando una Promise con setTimeout
        await new Promise<void>((resolve) => {
            setTimeout(() => resolve(), time);
        });

        vehicle.drive(distance);
        vehicle.stop();

        console.log(`El viaje con el ${vehicle.constructor.name.toLowerCase()} ${vehicle.getInfo()} ha finalizado después de recorrer ${distance} km.`);

        async function simulateTrip(vehicle: Vehicle, distance: number, time: number): Promise<void> {
            console.log("Iniciando recorrido...");
            vehicle.start();

            // Espera simulada usando una Promise con setTimeout
            await new Promise<void>((resolve) => {
                setTimeout(() => resolve(), time);
            });

            vehicle.drive(distance);
            vehicle.stop();

            console.log(`El viaje con el ${vehicle.constructor.name.toLowerCase()} ${vehicle.getInfo()} ha finalizado después de recorrer ${distance} km.`);
        }

    }


}

// Prueba del codigo
const truck = new Truck({
    marca: "Toyota",
    modelo: "FH16",
    año: 2023,
    tipoCombustible: FuelType.Diesel
});

truck.loadCargo(12000);
simulateTrip(truck, 120, 3000);
