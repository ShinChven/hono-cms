import React, { useState } from 'react'
import { Button, Form, Input, Layout, Menu, message, Card } from 'antd'
import { UserOutlined, LockOutlined, DashboardOutlined, FileTextOutlined } from '@ant-design/icons'

const { Header, Content, Sider } = Layout

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [loading, setLoading] = useState(false)

  const onFinish = async (values: any) => {
    setLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      })
      const data = await res.json()
      if (res.ok) {
        localStorage.setItem('token', data.token)
        setToken(data.token)
        message.success('Login successful')
      } else {
        message.error(data.error || 'Login failed')
      }
    } catch (error) {
      message.error('Network error')
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    setToken(null)
  }

  if (!token) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <Card title="CMS Login" className="w-96 shadow-lg">
          <Form
            name="login"
            onFinish={onFinish}
          >
            <Form.Item
              name="username"
              rules={[{ required: true, message: 'Please input your Username!' }]}
            >
              <Input prefix={<UserOutlined />} placeholder="Username" />
            </Form.Item>
            <Form.Item
              name="password"
              rules={[{ required: true, message: 'Please input your Password!' }]}
            >
              <Input.Password prefix={<LockOutlined />} placeholder="Password" />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" className="w-full" loading={loading}>
                Log in
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </div>
    )
  }

  return (
    <Layout className="min-h-screen">
      <Sider collapsible>
        <div className="h-8 m-4 bg-white/20 rounded" />
        <Menu theme="dark" defaultSelectedKeys={['1']} mode="inline" items={[
          { key: '1', icon: <DashboardOutlined />, label: 'Dashboard' },
          { key: '2', icon: <FileTextOutlined />, label: 'Posts' },
        ]} />
      </Sider>
      <Layout>
        <Header className="bg-white p-0 px-4 flex justify-end items-center">
          <Button onClick={logout}>Logout</Button>
        </Header>
        <Content className="m-4 p-6 bg-white rounded shadow">
          <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
          <p>Welcome to the CMS Console.</p>
        </Content>
      </Layout>
    </Layout>
  )
}
