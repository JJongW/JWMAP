import * as ChannelService from '@channel.io/channel-web-sdk-loader';

let booted = false;

// 채널톡 상담 버튼. VITE_CHANNEL_PLUGIN_KEY 가 없으면 아무것도 띄우지 않는다
export function bootChannelTalk() {
  const pluginKey = import.meta.env.VITE_CHANNEL_PLUGIN_KEY;
  if (!pluginKey || booted) return;
  booted = true;
  ChannelService.loadScript();
  ChannelService.boot({ pluginKey, language: 'ko' });
}
