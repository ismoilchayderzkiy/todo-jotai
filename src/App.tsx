import React, { useState } from 'react'
import { useAtom } from 'jotai'
import { UserData } from './provider/counter'
import { Button, Input, Modal, Select, Tooltip } from 'antd'
import {
	UserAddOutlined,
	DeleteOutlined,
	EditOutlined,
	SyncOutlined,
} from '@ant-design/icons'

type UserType = {
	id: number | string
	name: string
	status: boolean
}

const App = () => {
	const [data, setData] = useAtom(UserData)
	const [inpEditName, setInpEditName] = useState('')
	const [inpAddName, setInpAddName] = useState('')
	const [statusAdd, setStatusAdd] = useState<boolean | null>(null)
	const [isModalOpen, setIsModalOpen] = useState(false)
	const [isModalOpen1, setIsModalOpen1] = useState(false)
	const [editingId, setEditingId] = useState<number | string | null>(null)

	function deleteUser(id: number | string) {
		setData(prev => prev.filter(e => e.id !== id))
	}

	function editStatus(id: number | string) {
		setData(prev =>
			prev.map(e =>
				e.id === id ? { ...e, status: !e.status } : e
			)
		)
	}

	const showModal = (user: UserType) => {
		setEditingId(user.id)
		setInpEditName(user.name)
		setIsModalOpen(true)
	}

	const handleFormSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		setData(prev =>
			prev.map(e =>
				e.id === editingId ? { ...e, name: inpEditName } : e
			)
		)
		setIsModalOpen(false)
	}

	const showModal1 = () => {
		setIsModalOpen1(true)
	}

	const addUser = (e: React.FormEvent) => {
		e.preventDefault()
		if (!inpAddName.trim() || statusAdd === null) {
			alert('Введите имя и выберите статус')
			return
		}
		const obj: UserType = {
			name: inpAddName,
			status: statusAdd,
			id: Date.now(),
		}
		setData(prev => [...prev, obj])
		setInpAddName('')
		setStatusAdd(null)
		setIsModalOpen1(false)
	}

	return (
		<>
			<div className='text-center mt-6'>
				<Button
					type='primary'
					icon={<UserAddOutlined />}
					onClick={showModal1}
					className='text-lg shadow-lg'
				>
					Добавить пользователя
				</Button>
			</div>
			<Modal
				title='Добавить нового пользователя'
				open={isModalOpen1}
				footer={null}
				onCancel={() => setIsModalOpen1(false)}
			>
				<form onSubmit={addUser}>
					<Input
						placeholder='Имя пользователя'
						value={inpAddName}
						onChange={e => setInpAddName(e.target.value)}
						className='mb-3'
					/>
					<Select
						style={{ width: '100%' }}
						value={statusAdd}
						options={[
							{ value: true, label: 'Активен' },
							{ value: false, label: 'Неактивен' },
						]}
						onChange={value => setStatusAdd(value)}
						placeholder='Статус'
						className='mb-3'
					/>
					<Button type='primary' htmlType='submit' block>
						Добавить
					</Button>
				</form>
			</Modal>
			<Modal
				title='Редактировать пользователя'
				open={isModalOpen}
				footer={null}
				onCancel={() => setIsModalOpen(false)}
			>
				<form onSubmit={handleFormSubmit}>
					<Input
						placeholder='Новое имя...'
						value={inpEditName}
						onChange={e => setInpEditName(e.target.value)}
						className='mb-3'
					/>
					<Button type='primary' htmlType='submit' block>
						Сохранить
					</Button>
				</form>
			</Modal>

			<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 px-10'>
				{data.map(e => (
					<div
						key={e.id}
						className='bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 shadow-xl text-white rounded-3xl p-6 flex flex-col items-center transition-transform transform hover:scale-105 duration-300'
					>
						<p className='text-2xl font-bold mb-1'>{e.name}</p>
						<p className='text-sm mb-1'>ID: {e.id}</p>
						<p className={`text-lg font-semibold mb-3 ${e.status ? 'text-green-200' : 'text-red-200'}`}>
							{e.status ? 'Активен' : 'Неактивен'}
						</p>
						<div className='flex gap-2'>
							<Tooltip title='Удалить'>
								<Button
									danger
									icon={<DeleteOutlined />}
									onClick={() => deleteUser(e.id)}
								/>
							</Tooltip>
							<Tooltip title='Изменить статус'>
								<Button
									icon={<SyncOutlined />}
									onClick={() => editStatus(e.id)}
								/>
							</Tooltip>
							<Tooltip title='Редактировать'>
								<Button
									type='primary'
									icon={<EditOutlined />}
									onClick={() => showModal(e)}
								/>
							</Tooltip>
						</div>
					</div>
				))}
			</div>
		</>
	)
}

export default App
