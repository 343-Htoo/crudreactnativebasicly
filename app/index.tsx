import ButtonComponent from '@/components/button-component'
import CrudCard from '@/components/crud-card'
import api from '@/utils/api'
import { router } from 'expo-router'
import React, { useEffect, useState } from 'react'
import { StyleSheet, Text, View } from 'react-native'

type User = {
  id: number
  name: string
  email: string
}

const Index = () => {
  const [users, setUsers] = useState<User[]>([])

  const fetchUser = async () => {
    const response = await api.get("/user");
    setUsers(response.data)
  }

  useEffect(() => {
    fetchUser()
  }, [])

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CRUD</Text>
      <Text style={styles.subtitle}>user</Text>

      {users.map((user: any, index) => {
        return (
          <CrudCard
            name={user.name}
            email={user.email}
            key={index}
            id={user?._id}
            onDelete={fetchUser}
          />
        );
      })}

      <ButtonComponent
        title="Add User"
        onPress={() =>
          router.push({
            pathname: "/add-edit-form",
            params: { type: "add" },
          } as any)
        }
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f6fa',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#2d3436',
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 20,
    color: '#636e72',
  },
})

export default Index
