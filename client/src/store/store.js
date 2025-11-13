import { configureStore } from '@reduxjs/toolkit'
import authReducer  from './admin/auth-slice';
import adminProductsSlice from './admin/products-slice';
import adminCategorySlice from './admin/categories-slice';
import adminOrderSlice from './admin/order-slice';
import adminBrandSlice from './admin/brands-slice';

import shoppingProductSlice from './shop/products-slice';
import shoppingCartSlice from './shop/cart-slice';
import shopAddressSlice from './shop/address-slice';
import shopOrderSlice from './shop/order-slice';
import shopSearchSlice from './shop/search-slice';
import shopReviewSlice from './shop/review-sclice'

import commonFeatureSlice from './common-slice'


export const store = configureStore({
    reducer : {
        auth : authReducer,
        adminProducts : adminProductsSlice,
        adminOrder : adminOrderSlice,
        category : adminCategorySlice,
        brand : adminBrandSlice,
        
        shopProducts : shoppingProductSlice,
        shopCart : shoppingCartSlice,
        shopAddress  : shopAddressSlice,
        shopOrder :  shopOrderSlice,
        shopSearch : shopSearchSlice,
        shopReview : shopReviewSlice,
        commonFeature : commonFeatureSlice,
    },
});



