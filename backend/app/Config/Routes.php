<?php

use CodeIgniter\Router\RouteCollection;

/**
 * @var RouteCollection $routes
 */
$routes->get('/', 'Home::index');
$routes->post('register', 'Auth::register');
$routes->post('login', 'Auth::login');
$routes->get('users', 'Auth::getUsers', ['filter' => 'auth']);
$routes->get('teachers', 'Auth::getTeachers', ['filter' => 'auth']);