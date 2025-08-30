<?php
    require_once __DIR__ . "/../Model/productsModel.php";

    class ProductController {
        private $model;

        public function __construct() {
            $this->model = new ProductsModel();
        }

        public function listProducts() {
            $result = $this->model->listProducts();
            return ['status'=>'success', 'data'=>$result];
        }

        public function addProducts($data) {
            $result = $this->model->addProducts($data);
            return ['status'=>'success', 'data'=>$result];
        }

        public function editProducts($id, $data) {
            $result = $this->model->editProducts($id, $data);
            return ['status'=>'success', 'data'=>$result];
        }

        public function deleteProducts($id) {
            $result = $this->model->deleteProducts($id);
            return ['status'=>'success', 'data'=>$result];
        }

        public function validationStock($id) {
            $result = $this->model->validationStock($id);
            return ['status'=>'success', 'data'=>$result];
        }
    }
?>
