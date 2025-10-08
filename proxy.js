import Door from "./devices/door.js";
import Light from "./devices/light.js";

function lightHandler(lightDevice, house)
{
	return new Proxy
	(
		lightDevice,
		{
			get(target, prop, receiver)
			{
				if (prop === "turnOff")
				{
					return function (...args)
					{
						const doors = house.getDevices().filter(door => door instanceof Door);
						const anyDoorOpen = doors.some(door => door.state === false);

						if (anyDoorOpen) { console.log("Cannot turn off the light while a door is unlocked"); return; }

						return target[prop].apply(target, args);
					};
				}

				const value = Reflect.get(target, prop, target);
				return typeof value === "function" ? value.bind(target) : value;
			}
		}
	);
}

export default lightHandler;
