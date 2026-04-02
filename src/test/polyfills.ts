import { TextDecoder, TextEncoder } from 'node:util'
import { TransformStream, WritableStream } from 'node:stream/web'

if (!globalThis.TextEncoder) {
  globalThis.TextEncoder = TextEncoder
}

if (!globalThis.TextDecoder) {
  globalThis.TextDecoder = TextDecoder as unknown as typeof globalThis.TextDecoder
}

if (!globalThis.WritableStream) {
  globalThis.WritableStream = WritableStream as unknown as typeof globalThis.WritableStream
}

if (!globalThis.TransformStream) {
  globalThis.TransformStream = TransformStream as unknown as typeof globalThis.TransformStream
}

if (!globalThis.BroadcastChannel) {
  class MockBroadcastChannel {
    onmessage: ((event: MessageEvent) => void) | null = null

    constructor(channelName: string) {
      void channelName
    }

    postMessage(): void {}

    close(): void {}

    addEventListener(): void {}

    removeEventListener(): void {}

    dispatchEvent(): boolean {
      return true
    }
  }

  globalThis.BroadcastChannel = MockBroadcastChannel as unknown as typeof BroadcastChannel
}
