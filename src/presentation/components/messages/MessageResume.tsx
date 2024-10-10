import React from 'react';
import { Tag, Typography } from 'antd';

const { Title, Text } = Typography;

interface MessageResumeProps {
  message: {
    tag: string;
    title: string;
    content: string;
  };
}

const MessageResume: React.FC<MessageResumeProps> = ({ message }) => {
  return (
    <>
      <Tag color='blue' bordered={false}>{message.tag}</Tag>
      <Title level={4}>{message.title}</Title>
      <Text>{message.content}</Text>
    </>
  );
};

export default MessageResume;