# Code Review: Product Management API

## Issues Found

### 1. Controller Not Using Service Layer
**File:** `src/controllers/productController.ts`
- The controller defines its own local `products` array (lines 4-7) instead of using the ProductService
- Methods `getProducts` and `createProduct` operate on this local array
- Missing update and delete endpoints
- The service/repository layer is completely bypassed

### 2. Inconsistent Data Storage
- Repository has its own `products` array (src/repositories/product.repository.ts:3-6)
- Controller has duplicate local array (src/controllers/productController.ts:4-7)
- These are two separate arrays, leading to data inconsistency

### 3. Missing Controller Methods
- No update (`PUT/PATCH`) endpoint
- No delete (`DELETE`) endpoint
- Only GET and POST are implemented

### 4. Express Handler Issues
- Controller methods should be async to handle promises from service
- Error handling is missing

## How to Fix

### Option 1: Update Controller to Use Service (Recommended)
Modify `src/controllers/productController.ts` to:
1. Import and use ProductService
2. Remove local products array
3. Implement all CRUD operations
4. Add proper async/await and error handling

### Option 2: Keep Simple Approach (Not Recommended for Production)
If you want to keep the simple in-memory approach:
1. Remove service/repository layers
2. Keep controller as-is but add missing methods
3. Fix the duplicate array issue

## How to Run and Test with Postman

### Current State (Will Not Work Properly Due to Issues Above)

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Test with Postman:
   - GET `http://localhost:3000/api/products` 
   - POST `http://localhost:3000/api/products` with JSON body:
     ```json
     {
       "name": "Test Product",
       "price": 29.99,
       "description": "A test product"
     }
     ```

### Expected Behavior After Fixing
After fixing the controller to use the service layer:
- GET `/api/products` returns all products from repository
- POST `/api/products` creates product via service→repository
- PUT/PATCH `/api/products/:id` updates product
- DELETE `/api/products/:id` deletits product

## Recommendation
Fix the controller to properly use the service layer as this follows proper separation of concerns and makes the code maintainable.