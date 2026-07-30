declare module 'react-modal-video' {
  import { Component } from 'react';

  interface ModalVideoProps {
    channel: 'youtube' | 'vimeo' | 'youku' | 'custom';
    isOpen: boolean;
    videoId?: string;
    url?: string;
    ratio?: string;
    onClose: () => void;
    animationSpeed?: number;
  }

  export default class ModalVideo extends Component<ModalVideoProps> {}
}

declare module 'react-modal-video/css/modal-video.css';
