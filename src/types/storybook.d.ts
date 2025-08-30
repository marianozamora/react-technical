declare module '@storybook/react' {
  export interface Meta<T = any> {
    title?: string;
    component?: T;
    parameters?: any;
    tags?: string[];
    argTypes?: any;
    decorators?: any[];
  }

  export interface StoryObj<T = any> {
    args?: any;
    render?: (args: any) => any;
    parameters?: any;
  }
}