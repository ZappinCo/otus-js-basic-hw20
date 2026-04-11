import { User } from './User.js'; // adjust import based on your export

describe('User class', () => {
  let promptMock;
  let alertMock;
  let consoleLogSpy;

  beforeEach(() => {
    promptMock = jest.spyOn(window, 'prompt').mockImplementation(() => 'Mocked value');
    alertMock = jest.spyOn(window, 'alert').mockImplementation(() => { });
    consoleLogSpy = jest.spyOn(console, 'log').mockImplementation(() => { });
  });

  afterEach(() => {
    promptMock.mockRestore();
    alertMock.mockRestore();
    consoleLogSpy.mockRestore();
  });

  test('constructor sets the name', () => {
    const user = new User('Alice');
    expect(user.name).toBe('Alice');
  });

  test('askName calls prompt, updates name, and returns this', () => {
    const user = new User('Bob');
    promptMock.mockImplementationOnce(() => 'Charlie');

    const result = user.askName();

    expect(promptMock).toHaveBeenCalledWith("What's your name?");
    expect(user.name).toBe('Charlie');
    expect(result).toBe(user);
  });

  test('askAge calls prompt', () => {
    const user = new User('Alice');
    promptMock.mockImplementationOnce(() => '25');

    const result = user.askAge();

    expect(promptMock).toHaveBeenCalledWith("What's your age?");
    expect(user.age).toBe('25');
    expect(result).toBe(user);
  });

  test('showAgeInConsole logs age', () => {
    const user = new User('Alice');
    user.age = 30;

    const result = user.showAgeInConsole();

    expect(consoleLogSpy).toHaveBeenCalledWith(30);
    expect(result).toBe(user);
  });

  test('showNameInAlert shows alert', () => {
    const user = new User('Alice');
    const result = user.showNameInAlert();
    expect(alertMock).toHaveBeenCalledWith('Name: Alice');
    expect(result).toBe(user);
  });

  test('method chaining works', () => {
    const user = new User();
    promptMock
      .mockImplementationOnce(() => 'John')
      .mockImplementationOnce(() => '28');

    const result = user.askName().askAge().showAgeInConsole().showNameInAlert();

    expect(user.name).toBe('John');
    expect(user.age).toBe('28');
    expect(consoleLogSpy).toHaveBeenCalledWith('28');
    expect(alertMock).toHaveBeenCalledWith('Name: John');
    expect(result).toBe(user);
  });
});