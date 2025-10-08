class Mediator
{
	#users;

	constructor() { this.#users = []; }

	registerUser(user) { if (!this.#users.includes(user)) { this.#users.push(user); } }
	getUsers() { return [...this.#users]; }

	send(message, fromUser, toUser = null) { throw new Error('Method not implemented'); }
}

class Chat extends Mediator
{
	constructor()
	{
		super();
		if (Chat.instance) { return Chat.instance; }
		Chat.instance = this;
	}

	send(message, fromUser, toUser = null)
	{
		if (!super.getUsers().includes(fromUser)) { throw new Error('Sender is not registered in the chat'); }

		console.log(`Chat sending message from ${fromUser.name}#${fromUser.id} to ${toUser ? toUser.name + '#' + toUser.id : 'everyone'}: ${message}`);

		if (toUser)
		{
			if (!super.getUsers().includes(toUser)) { throw new Error('Recipient is not registered in the chat'); }
			toUser.receive(message, fromUser);
			return;
		}

		super.getUsers().forEach
		(
			user =>
			{
				if (user !== fromUser) { user.receive(message, fromUser); }
			}
		);
	}
}

export default new Chat();