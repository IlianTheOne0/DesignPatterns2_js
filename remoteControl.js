class RemoteControl
{
	pressButton(command)
	{
		if (!command || typeof command.execute !== 'function') { throw new Error('Invalid command passed to remote'); }
		command.execute();
	}
}

export default RemoteControl;