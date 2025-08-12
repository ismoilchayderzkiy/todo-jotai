import { atom } from 'jotai'
import React from 'react'

export const UserData = atom<
	{
		id: number
		status: boolean
		name: string
	}[]
>(
	Array.from({ length: 3		 }, (_, i) => ({
		name: 'user' + (i + 1),
		id: i + 1,
		status: false,
	}))
)
