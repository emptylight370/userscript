// https://scriptcat.org/zh-CN/script-show-page/2253

/** 提示框类型：预设主题，或自定义配色对象 */
type ShowMessageType =
  | 'success'
  | 'error'
  | 'warning'
  | 'info'
  | { backgroundColor: string; textColor: string };

/** 提示框位置 */
type ShowMessagePosition =
  | 'top-right'
  | 'top-left'
  | 'bottom-right'
  | 'bottom-left'
  | 'center-top'
  | 'center-bottom'
  | 'center';

interface ShowMessageOptions {
  /** 提示框中的内容（支持 HTML） */
  message: string;
  /** 提示框类型，默认 'info' */
  type?: ShowMessageType;
  /** 提示框位置，默认 'center-top' */
  position?: ShowMessagePosition;
  /** 提示框透明度，范围 0（完全透明）到 1（完全不透明），默认 0.8 */
  opacity?: number;
  /** 自动关闭时间（秒），默认 3；设为 false 则不自动关闭并强制显示关闭按钮 */
  autoClose?: boolean | number;
  /** 是否显示关闭按钮；autoClose 为 false 时强制为 true */
  hasCloseButton?: boolean;
}

/**
 * 显示自定义的提示框
 * @param options - 配置对象或提示消息字符串
 */
export function show_message(options: string | ShowMessageOptions): void;
