import React, { useState } from 'react'
import useDarkMode from './useDarkMode'
import Button from '@mui/material/Button'
import {
	useAddImageMutation,
	useAddTodoMutation,
	useCheckTodoMutation,
	useDeleteImageMutation,
	useDeleteTodoMutation,
	useEditTodoMutation,
	useGetTodoByIdQuery,
	useGetTodoQuery,
} from './api/TodoApi'
import Drawer from '@mui/material/Drawer'
import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'

const style = {
	position: 'absolute',
	top: '50%',
	left: '50%',
	transform: 'translate(-50%, -50%)',
	width: 400,
	bgcolor: 'background.paper',
	border: '2px solid #000',
	boxShadow: 24,
	p: 4,
}

const App = () => {
	const [theme, toggleTheme] = useDarkMode()
	const { data, isLoading } = useGetTodoQuery()
	const [DeleteTodo] = useDeleteTodoMutation()
	const [CheckTodo] = useCheckTodoMutation()
	const [idX, setIdX] = useState(null)
	const { data: dataById } = useGetTodoByIdQuery(idX, { skip: !idX })
	const [deleteImage] = useDeleteImageMutation()
	const [AddImage] = useAddImageMutation()

	// ----------------------------Add--------------------
	const [AddTodo] = useAddTodoMutation()
	const [open, setOpen] = React.useState(false)
	const handleOpen = () => setOpen(true)
	const handleClose = () => setOpen(false)

	const handleSubmit = async e => {
		e.preventDefault()
		const formData = new FormData()
		formData.append('Name', e.target['Name'].value)
		formData.append('Description', e.target['Description'].value)
		formData.append('Images', e.target['Images'].files[0])
		try {
			await AddTodo(formData).unwrap()
			handleClose()
			e.target.reset()
		} catch (error) {
			console.error(error)
		}
	}

	// ----------------EDIT-------------------------------
	const [EditTodo] = useEditTodoMutation()
	const [openEdit, setOpenEdit] = React.useState(false)
	const handleOpenEdit = () => setOpenEdit(true)
	const handleCloseEdit = () => setOpenEdit(false)
  const [idx, setIdx] = useState(null)

  function handleEditSubmit (e) {
    e.preventDefault()
    const edited = {
      id: idx,
      name: e.target['Name'].value,
      description: e.target['Description'].value
    }
    EditTodo(edited)
    handleCloseEdit()

  }




	const [state, setState] = React.useState({
		top: false,
		left: false,
		bottom: false,
		right: false,
	})

	const toggleDrawer = (anchor, open) => event => {
		if (
			event.type === 'keydown' &&
			(event.key === 'Tab' || event.key === 'Shift')
		) {
			return
		}

		setState({ ...state, [anchor]: open })
	}
	const list = anchor => (
		<Box
			sx={{ width: 500, padding: '30px' }}
			role='presentation'
			onClick={toggleDrawer(anchor, false)}
			onKeyDown={toggleDrawer(anchor, false)}
		>
			<h1 className='text-[45px] text-center'>
				<em>Information</em>
			</h1>
			<h1 className='text-[35px]'>{dataById?.data?.name}</h1>
			<h1 className='text-20px pt-[25px]'>{dataById?.data?.description}</h1>
			<h1 className='text-20px py-[20px]'>
				{dataById?.data?.isCompleted ? 'Active' : 'Inactive'}
			</h1>

			{dataById?.data?.images?.length > 0 && (
				<div className='grid gap-6'>
					{dataById.data.images.map(e => (
						<div key={e.id} className='flex flex-col items-center'>
							<img
								src={`https://to-dos-api.softclub.tj/images/${e.imageName}`}
								alt=''
								className='w-[300px] rounded-2xl'
							/>
							<div className='pt-[]'>
								<Button
									variant='outlined'
									color='error'
									onClick={() => deleteImage(e.id)}
								>
									delete Image
								</Button>
							</div>
						</div>
					))}
				</div>
			)}
		</Box>
	)

	if (isLoading) return <h2>Загрузка...</h2>
	return (
		<div className='bg-amber-50 dark:text-white dark:bg-gray-700 pb-[100px] lg:pb-[200px]'>
			<h1 className='text-[40px] lg:text-[110px] text-center'>
				<em>My ToDo List</em>
			</h1>
			<div className='p-[20px] flex justify-between items-center'>
				<button
					onClick={toggleTheme}
					className='px-4 py-2 m-4 rounded bg-gray-800 text-white dark:bg-white dark:text-gray-800 shadow-2xl'
				>
					{' '}
					{theme}
				</button>
				<Button variant='contained' onClick={handleOpen}>
					+ Add New Todo
				</Button>
			</div>

			{/* modalka dlya add------------------------------------ */}
			<div>
				<Modal
					open={open}
					onClose={handleClose}
					aria-labelledby='modal-modal-title'
					aria-describedby='modal-modal-description'
				>
					<Box sx={{ ...style, border: 'none', borderRadius: '10px' }}>
						<form
							action=''
							onSubmit={handleSubmit}
							className='grid grid-cols-1 gap-[20px]'
						>
							<input
								type='text'
								name='Name'
								id=''
								placeholder='Name...'
								className='p-[7px] text-[#4d96f7] border border-[#4d96f7] rounded-[4px]'
							/>
							<input
								type='text'
								name='Description'
								id=''
								placeholder='Description'
								className='p-[7px] text-[#4d96f7] border border-[#4d96f7] rounded-[4px]'
							/>
							<input
								type='file'
								name='Images'
								id=''
								placeholder='Images...'
								className='p-[7px] text-[#4d96f7] border border-[#4d96f7] rounded-[4px]'
							/>
							<Button variant='contained' type='submit'>
								Add
							</Button>
						</form>
					</Box>
				</Modal>
			</div>

			{/* ----------------------------------------------- */}

			<div className='w-[90%] m-auto grid grid-cols-1 lg:grid-cols-4 gap-[40px] mt-[30px] lg:mt-[60px]'>
				{data?.data?.map((elem: any) => (
					<div
						key={elem.id}
						className='p-[30px] dark:bg-gray-800 bg-amber-100 rounded-2xl shadow-2xl text-center dark:shadow-2xl'
					>
						{elem.images && elem.images.length > 0 ? (
							<img
								src={`https://to-dos-api.softclub.tj/images/${elem.images[0].imageName}`}
								alt={elem.name}
								className='rounded-2xl w-[400px] h-[250px]'
							/>
						) : (
							<div></div>
						)}
						<h2 className='text-[30px]'>{elem.name}</h2>
						<p className='text-gray-700 py-[20px] dark:text-gray-400'>
							{elem.description}
						</p>
						<p>
							<em>{elem.isCompleted ? 'Active' : 'Inactive'}</em>
						</p>
						<div className='py-[30px] flex justify-between'>
							<Button variant='outlined' onClick={() =>{
                handleOpenEdit(elem.id)
                setIdx(elem.id)
              }}>edit</Button>
							<Button
								variant='outlined'
								color='error'
								onClick={async () => await DeleteTodo(elem.id).unwrap()}
							>
								delete
							</Button>
							<input
								type='checkbox'
								className='w-[35px] h-[35px]'
								checked={elem.isCompleted}
								onChange={async () => await CheckTodo(elem.id).unwrap()}
							/>
							<Button
								onClick={() => {
									setIdX(elem.id)
									toggleDrawer('right', true)({ type: 'click' })
								}}
								variant='outlined'
							>
								Info
							</Button>
						</div>
						<div>
							<React.Fragment key={'right'}>
								<Drawer
									anchor={'right'}
									open={state['right']}
									onClose={toggleDrawer('right', false)}
								>
									{list('right')}
								</Drawer>
							</React.Fragment>
						</div>
						<div>
							<Modal
								open={openEdit}
								onClose={handleCloseEdit}
								aria-labelledby='modal-modal-title'
								aria-describedby='modal-modal-description'
							>
								<Box sx={{ ...style, border: 'none', borderRadius: '10px' }}>
									<form
										action=''
										onSubmit={handleEditSubmit}
										className='grid grid-cols-1 gap-[20px]'
									>
										<input
											type='text'
											name='Name'
											id=''
											defaultValue={elem.name}
											className='p-[7px] text-[#4d96f7] border border-[#4d96f7] rounded-[4px]'
										/>
										<input
											type='text'
											name='Description'
											id=''
											defaultValue={elem.description}
											className='p-[7px] text-[#4d96f7] border border-[#4d96f7] rounded-[4px]'
										/>
										<input
											type='file'
											name='Images'
											id=''
											placeholder='Images...'
											className='p-[7px] text-[#4d96f7] border border-[#4d96f7] rounded-[4px]'
										/>
										<Button variant='contained' type='submit'>
											edit
										</Button>
									</form>
								</Box>
							</Modal>
						</div>
					</div>
				))}
			</div>
		</div>
	)
}

export default App
