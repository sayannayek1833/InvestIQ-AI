'use client';

import { Modal, ModalProps } from './Modal';

export type DialogProps = ModalProps;

export function Dialog(props: DialogProps) {
  return <Modal {...props} />;
}
