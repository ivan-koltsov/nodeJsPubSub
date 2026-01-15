import PubSub from './index';
const events = new PubSub();

const test1 = events.subscribe("testEvent1", (data) => {
  console.log(data, "test1");
});

const test2 = events.subscribe("testEvent1", (data) => {
  console.log(data, "test2");
});

const test3 = events.subscribe("testEvent3", (data) => {
  console.log(data, "test3");
});

describe('PubSub', () => {
  let pubSub: PubSub;

  beforeEach(() => {
    pubSub = new PubSub();
  });

  test('should publish data to subscribers', () => {
    const callback1 = jest.fn();
    const callback2 = jest.fn();

    pubSub.subscribe('testEvent1', callback1);
    pubSub.subscribe('testEvent1', callback2);

    pubSub.publish('testEvent1', 'some message 1');

    expect(callback1).toHaveBeenCalledWith('some message 1');
    expect(callback2).toHaveBeenCalledWith('some message 1');
  });

  it('should publish data to the correct event subscribers', () => {
    const callback1 = jest.fn();
    const callback2 = jest.fn();

    pubSub.subscribe('testEvent1', callback1);
    pubSub.subscribe('testEvent2', callback2);

    pubSub.publish('testEvent1', 'some message 1');

    expect(callback1).toHaveBeenCalledWith('some message 1');
    expect(callback2).not.toHaveBeenCalled();
  });

  it('should unsubscribe a subscriber', () => {
    const callback1 = jest.fn();
    const subscription = pubSub.subscribe('testEvent1', callback1);

    pubSub.publish('testEvent1', 'some message 1');
    expect(callback1).toHaveBeenCalledWith('some message 1');

    subscription.unsubscribe();
    pubSub.publish('testEvent1', 'some message 2');

    expect(callback1).toHaveBeenCalledTimes(1);
  });

  it('should handle multiple publishes and unsubscribes correctly', () => {
    const callback1 = jest.fn();
    const callback2 = jest.fn();

    const sub1 = pubSub.subscribe("testEvent1", callback1);
    pubSub.subscribe("testEvent1", callback2);

    pubSub.publish("testEvent1", "some message 1");
    expect(callback1).toHaveBeenCalledWith("some message 1");
    expect(callback2).toHaveBeenCalledWith("some message 1");

    sub1.unsubscribe();

    pubSub.publish("testEvent1", "some message 2");
    expect(callback1).toHaveBeenCalledTimes(1);
    expect(callback2).toHaveBeenCalledWith("some message 2");
  });
});