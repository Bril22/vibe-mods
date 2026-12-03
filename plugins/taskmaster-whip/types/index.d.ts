export type Frame = number

declare module 'claude-code' {
  interface PluginState {
    'taskmaster-whip': { frame: Frame; whips: number }
  }
}
