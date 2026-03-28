<?php

namespace App\Controllers;

use App\Models\AuthUserModel;
use App\Models\TeacherModel;
use CodeIgniter\RESTful\ResourceController;
use Firebase\JWT\JWT;

class Auth extends ResourceController
{
    public function register()
    {
        $userModel = new AuthUserModel();
        $teacherModel = new TeacherModel();

        $data = $this->request->getJSON(true);

        // Step 1: Insert into auth_user
        $userData = [
            'email' => $data['email'],
            'first_name' => $data['first_name'],
            'last_name' => $data['last_name'],
            'password' => password_hash($data['password'], PASSWORD_DEFAULT)
        ];

        $userId = $userModel->insert($userData);

        // Step 2: Insert into teachers with FK
        $teacherData = [
            'user_id' => $userId,
            'university_name' => $data['university_name'],
            'gender' => $data['gender'],
            'year_joined' => $data['year_joined']
        ];

        $teacherModel->insert($teacherData);

        return $this->response->setJSON([
            'message' => 'User and Teacher created successfully'
        ]);
    }

    public function login()
    {
        $userModel = new AuthUserModel();
        $data = $this->request->getJSON(true);

        $user = $userModel->where('email', $data['email'])->first();

        if (!$user || !password_verify($data['password'], $user['password'])) {
            return $this->response->setStatusCode(401)
                                 ->setJSON(['error' => 'Invalid credentials']);
        }

        $key = getenv('JWT_SECRET');

        $payload = [
            'id' => $user['id'],
            'email' => $user['email'],
            'iat' => time(),
            'exp' => time() + 3600
        ];

        $token = JWT::encode($payload, $key, 'HS256');

        return $this->response->setJSON([
            'token' => $token
        ]);
    }
    public function getUsers()
    {
        $userModel = new AuthUserModel();
        return $this->response->setJSON($userModel->findAll());
    }
    public function getTeachers()
    {
        $teacherModel = new TeacherModel();
        return $this->response->setJSON($teacherModel->findAll());
    }
}