type Unsubscribe = () => void;

class PubSub {
  private subscriptions: { [event: string]: ((data: unknown) => void)[] } = {};

  subscribe(
    event: string,
    callback: (data: unknown) => void
  ): { unsubscribe: Unsubscribe } {
    if (!this.subscriptions[event]) {
      this.subscriptions[event] = [];
    }

    this.subscriptions[event].push(callback);

    return {
      unsubscribe: () => {
        this.subscriptions[event] = this.subscriptions[event].filter(
          (cb) => cb !== callback
        );
      },
    };
  }

  publish(event: string, data: unknown): void {
    if (this.subscriptions[event]) {
      this.subscriptions[event].forEach((callback) => {
        callback(data);
      });
    }
  }
}

export default PubSub;
