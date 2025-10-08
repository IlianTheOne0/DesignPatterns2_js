import Observer from "./observer.js";
import Temperature from "./dataUnits/temperature.js";

class Mode
{
	#name;

	constructor(name) { this.#name = name; }

	get name() { return this.#name; }
}

class EcoMode extends Mode
{
	constructor() { super('EcoMode'); }
}

class ComfortMode extends Mode
{
	constructor() { super('ComfortMode'); }
}

class HeatingSystem extends Observer
{
	#strategy;

	setStrategy(strategy) { this.#strategy = strategy; console.log(`Heating system set to ${this.#strategy.name}`); }
	executeStrategy() { if (!this.#strategy) { throw new Error('No strategy set for heating system'); } console.log(`Heating system is running in ${this.#strategy.name}`); }

	update(data)
	{
		switch (true)
		{
			case data instanceof Temperature:
			{
				const newStrategy = data.temperature < 20 ? new EcoMode() : new ComfortMode();
				console.log(`Heating system received temperature update: ${data.temperature}°C; Changing strategy to ${newStrategy.name}`);
				this.setStrategy(newStrategy);
				this.executeStrategy();
			} break;
			default: { throw new Error('Unknown data type'); }
		}
	}
}

export { EcoMode, ComfortMode, HeatingSystem };