/**
 * @swagger
 * tags:
 *  name: Category
 *  description: Category module and Routes
 */

/**
 * @swagger
 *  components:
 *   schemas:
 *    CreateCategory:
 *     type: object
 *     required:
 *      - name
 *      - icon
 *     properties:
 *      name:
 *       type: string
 *      slug:
 *       type: string
 *      icon:
 *       type: string
 *      parent:
 *       type: string
 */

/**
 * @swagger
 * /api/category:
 *  post:
 *   summary: create new category
 *   tags:
 *    - Category
 *   requestBody:
 *    content:
 *     application/x-www-form-urlencoded:
 *      schema:
 *       $ref: '#/components/schemas/CreateCategory'
 *     application/json:
 *      schema:
 *       $ref: '#/components/schemas/CreateCategory'
 *   responses:
 *    201:
 *     description: created
 */

/**
 * @swagger
 * /api/category:
 *  get:
 *   summary: get all category
 *   tags:
 *    - Category
 *   responses:
 *    200:
 *     description: successfuly
 */

/**
 * @swagger
 * /api/category/{id}:
 *  delete:
 *   summary: deleted category and all options by id
 *   tags:
 *    - Category
 *   parameters:
 *    - in: path
 *      name: id
 *   responses:
 *    200:
 *     description: successfuly
 */
