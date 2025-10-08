class User
{
	static id = 0;

	constructor(name) { this.name = name; this.id = User.id++; console.log(`User ${this.name} ${this.id} created`); }

	receive(message, fromUser) { console.log(`${this.name}#${this.id} received message from ${fromUser.name}#${fromUser.id}: ${message}`); }
}

export default User;