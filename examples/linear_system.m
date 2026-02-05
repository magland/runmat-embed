% Solving a system of linear equations
% Ax = b

% Define matrix A
A = [3, 2, -1; 2, -2, 4; -1, 0.5, -1];

% Define vector b
b = [1; -2; 0];

disp('System of equations: Ax = b')
disp('Matrix A:')
disp(A)
disp('Vector b:')
disp(b)

% Solve using backslash operator
x = A \ b;

disp('Solution x:')
disp(x)

% Verify solution
residual = A * x - b;
disp('Residual (should be close to zero):')
disp(residual)
